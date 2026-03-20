import React from 'react'
import { Trophy, Home, RotateCw } from 'lucide-react'

export default function ResultsScreen({ results, onBackHome, onPlayAgain }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Trophy Animation */}
        <div className="text-center mb-8">
          <div className="inline-block mb-6 animate-bounce">
            <Trophy className="w-24 h-24 text-yellow-400" />
          </div>
          <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 mb-2">
            ¡Completado!
          </h1>
          <p className="text-slate-300">Excelente trabajo</p>
        </div>

        {/* Results Card */}
        <div className="bg-slate-800/40 backdrop-blur border-2 border-slate-700 rounded-2xl p-8 space-y-6 mb-8">
          {/* Nickname */}
          <div>
            <p className="text-sm text-slate-400 mb-1">Jugador</p>
            <p className="text-2xl font-bold text-cyan-400">{results.nickname}</p>
          </div>

          {/* Modo */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-slate-400 mb-1">Modo</p>
              <p className="text-xl font-bold text-white">Cálculo {results.modoJuego}</p>
            </div>
            <div>
              <p className="text-sm text-slate-400 mb-1">Operaciones</p>
              <p className="text-xl font-bold text-white">{results.modoJuego}</p>
            </div>
          </div>

          {/* Tiempo */}
          <div className="bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-400/50 rounded-lg p-4 text-center">
            <p className="text-sm text-slate-400 mb-2">Tiempo Total</p>
            <p className="text-4xl font-bold text-cyan-400">
              {results.tiempoFormato}
            </p>
          </div>

          {/* Milisegundos exacto */}
          <div className="text-center">
            <p className="text-sm text-slate-400">Tiempo exacto</p>
            <p className="text-lg font-mono text-slate-300">{results.tiempoMs} ms</p>
          </div>
        </div>

        {/* Actions */}
        <div className="space-y-3">
          <button
            onClick={onPlayAgain}
            className="w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-500 hover:shadow-lg hover:shadow-cyan-400/50 text-white rounded-lg font-bold flex items-center justify-center gap-2 transition"
          >
            <RotateCw className="w-5 h-5" />
            Jugar de Nuevo
          </button>
          <button
            onClick={onBackHome}
            className="w-full py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-bold flex items-center justify-center gap-2 transition"
          >
            <Home className="w-5 h-5" />
            Volver al Inicio
          </button>
        </div>

        {/* Message */}
        <p className="text-center text-sm text-slate-400 mt-6">
          Tu resultado ha sido guardado en el ranking
        </p>
      </div>
    </div>
  )
}
