import React, { useState, useRef, useEffect } from 'react'
import { User, Play } from 'lucide-react'

export default function NicknameInput({ onStart, modoJuego, onCancel }) {
  const [nickname, setNickname] = useState('')
  const [error, setError] = useState('')
  const inputRef = useRef(null)

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!nickname.trim()) {
      setError('Por favor, ingresa un nickname')
      return
    }
    
    if (nickname.length < 2) {
      setError('El nickname debe tener al menos 2 caracteres')
      return
    }
    
    if (nickname.length > 20) {
      setError('El nickname no puede exceder 20 caracteres')
      return
    }

    onStart(nickname.trim())
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSubmit(e)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="w-full max-w-md bg-slate-800 border-2 border-cyan-400 rounded-xl shadow-2xl shadow-cyan-400/30 p-8">
        <div className="text-center mb-6">
          <div className="inline-block p-3 bg-cyan-400/20 rounded-full mb-4">
            <User className="w-6 h-6 text-cyan-400" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">¡Bienvenido!</h2>
          <p className="text-slate-300 mb-4">
            Modo: <span className="font-bold text-cyan-400">Cálculo {modoJuego}</span>
          </p>
          <p className="text-sm text-slate-400">
            Ingresa tu nickname para guardar tu tiempo en el ranking
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <input
              ref={inputRef}
              type="text"
              value={nickname}
              onChange={(e) => {
                setNickname(e.target.value)
                setError('')
              }}
              onKeyPress={handleKeyPress}
              placeholder="Tu nickname..."
              maxLength="20"
              className="w-full px-4 py-3 bg-slate-700 border-2 border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/50 transition"
            />
            <div className="text-right text-xs text-slate-400 mt-1">
              {nickname.length}/20
            </div>
          </div>

          {error && (
            <div className="p-3 bg-red-500/20 border border-red-500/50 rounded-lg text-red-300 text-sm">
              {error}
            </div>
          )}

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-semibold transition"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 hover:shadow-lg hover:shadow-cyan-400/50 text-white rounded-lg font-semibold transition flex items-center justify-center gap-2"
            >
              <Play className="w-4 h-4" />
              Jugar
            </button>
          </div>
        </form>

        <p className="text-xs text-slate-500 text-center mt-4">
          Tu nickname será guardado con tu tiempo en el ranking
        </p>
      </div>
    </div>
  )
}
