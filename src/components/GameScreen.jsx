import React, { useState, useEffect, useRef } from 'react'
import { generateGameOperations, validateAnswer, formatTime } from '../services/gameLogic'
import { saveScore } from '../services/supabaseClient'
import { Clock, Check, X } from 'lucide-react'

export default function GameScreen({ nickname, modoJuego, onGameEnd, onCancel }) {
  const [operations, setOperations] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [userAnswer, setUserAnswer] = useState('')
  const [elapsedTime, setElapsedTime] = useState(0)
  const [gameActive, setGameActive] = useState(true)
  const [feedback, setFeedback] = useState(null)
  const inputRef = useRef(null)
  const startTimeRef = useRef(Date.now())
  const timerIntervalRef = useRef(null)
  const advancingRef = useRef(false)

  // Inicializar operaciones
  useEffect(() => {
    const gameOps = generateGameOperations(modoJuego)
    setOperations(gameOps)
  }, [modoJuego])

  // Temporizador de alta precisión
  useEffect(() => {
    timerIntervalRef.current = setInterval(() => {
      const now = Date.now()
      const elapsed = now - startTimeRef.current
      setElapsedTime(elapsed)
    }, 10)

    return () => clearInterval(timerIntervalRef.current)
  }, [])

  // Enfocar input
  useEffect(() => {
    if (inputRef.current && gameActive) {
      inputRef.current.focus()
    }
  }, [currentIndex, gameActive])

  // Validar respuesta
  const handleSubmitAnswer = (e) => {
    e.preventDefault()

    // Ignorar envíos vacíos o mientras se avanza a la siguiente operación
    if (!gameActive || operations.length === 0 || advancingRef.current || !userAnswer) return

    const currentOp = operations[currentIndex]
    const isCorrect = validateAnswer(userAnswer, currentOp.correctAnswer)

    if (isCorrect) {
      advancingRef.current = true
      setFeedback({ type: 'correct', message: '✓ Correcto!' })
      
      // Avanzar a la siguiente operación
      setTimeout(() => {
        if (currentIndex + 1 >= operations.length) {
          // Juego completado
          endGame(elapsedTime)
        } else {
          setCurrentIndex(currentIndex + 1)
          setUserAnswer('')
          setFeedback(null)
          advancingRef.current = false
        }
      }, 300)
    } else {
      setFeedback({
        type: 'incorrect',
        message: `✗ Incorrecto. Respuesta: ${currentOp.correctAnswer}`
      })
      setUserAnswer('')
      setTimeout(() => setFeedback(null), 1500)
    }
  }

  const endGame = async (finalTime) => {
    setGameActive(false)
    clearInterval(timerIntervalRef.current)

    // Guardar score en Supabase
    try {
      await saveScore(nickname, finalTime, modoJuego)
    } catch (error) {
      console.error('Error guardando score:', error)
    }

    // Pasar resultados a componente padre
    setTimeout(() => {
      onGameEnd({
        nickname,
        modoJuego,
        tiempoMs: finalTime,
        tiempoFormato: formatTime(finalTime)
      })
    }, 500)
  }

  if (operations.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-300">Cargando juego...</p>
        </div>
      </div>
    )
  }

  const currentOp = operations[currentIndex]
  const progress = ((currentIndex + 1) / operations.length) * 100

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-white mb-1">
              Cálculo {modoJuego}
            </h1>
            <p className="text-cyan-400 font-semibold">{nickname}</p>
          </div>
          <div className="text-right">
            <div className="flex items-center gap-2 text-cyan-400 font-bold text-2xl mb-2">
              <Clock className="w-6 h-6" />
              {formatTime(elapsedTime)}
            </div>
            <button
              onClick={onCancel}
              className="text-sm px-3 py-1 bg-slate-700 hover:bg-slate-600 text-white rounded transition"
            >
              Cancelar
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between text-sm text-slate-400 mb-2">
            <span>Progreso</span>
            <span>{currentIndex + 1}/{modoJuego}</span>
          </div>
          <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-300"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* Game Card */}
        <div className="bg-slate-800/40 backdrop-blur border-2 border-slate-700 rounded-2xl p-8 md:p-12 mb-8">
          {/* Operación */}
          <div className="text-center mb-12">
            <div className="text-5xl md:text-6xl font-bold text-white mb-4">
              <span className="text-cyan-300">{currentOp.num1}</span>
              <span className="text-slate-400 mx-3">{currentOp.operation}</span>
              <span className="text-blue-300">{currentOp.num2}</span>
              <span className="text-slate-400 mx-3">=</span>
              <span className="text-slate-500">?</span>
            </div>
          </div>

          {/* Input */}
          <form onSubmit={handleSubmitAnswer} className="space-y-4">
            <div>
              <input
                ref={inputRef}
                type="text"
                inputMode="numeric"
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value.replace(/[^0-9-]/g, ''))}
                placeholder="Escribe la respuesta..."
                disabled={!gameActive}
                className="w-full text-center px-4 py-4 text-2xl md:text-3xl font-bold bg-slate-700 border-2 border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/50 transition disabled:opacity-50"
              />
            </div>

            {/* Feedback */}
            {feedback && (
              <div
                className={`text-center p-3 rounded-lg font-semibold flex items-center justify-center gap-2 ${
                  feedback.type === 'correct'
                    ? 'bg-green-500/20 text-green-300 border border-green-500/50'
                    : 'bg-red-500/20 text-red-300 border border-red-500/50'
                }`}
              >
                {feedback.type === 'correct' ? (
                  <Check className="w-5 h-5" />
                ) : (
                  <X className="w-5 h-5" />
                )}
                {feedback.message}
              </div>
            )}

            <button
              type="submit"
              disabled={!gameActive || !userAnswer}
              className="w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-500 hover:shadow-lg hover:shadow-cyan-400/50 text-white rounded-lg font-bold text-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Enviar (Enter)
            </button>
          </form>
        </div>

        {/* Tips */}
        <div className="text-center text-sm text-slate-400">
          <p>💡 Presiona Enter para enviar tu respuesta rápidamente</p>
        </div>
      </div>
    </div>
  )
}
