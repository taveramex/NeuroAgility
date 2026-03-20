import React, { useState } from 'react'
import { Zap, BarChart3, Info } from 'lucide-react'

export default function MenuScreen({ onSelectMode, onViewLeaderboard, onViewAbout }) {
  const [hoverMode, setHoverMode] = useState(null)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-4xl">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <Zap className="w-16 h-16 text-cyan-400 animate-pulse" />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 mb-2">
            NeuroAgility
          </h1>
          <p className="text-lg text-slate-300">Entrena tu mente con cálculos rápidos</p>
        </div>

        {/* Mode Selection Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Cálculo 20 */}
          <div
            onMouseEnter={() => setHoverMode(20)}
            onMouseLeave={() => setHoverMode(null)}
            onClick={() => onSelectMode(20)}
            className={`cursor-pointer p-8 rounded-2xl border-2 transition-all duration-300 ${
              hoverMode === 20
                ? 'border-cyan-400 bg-slate-800/50 shadow-2xl shadow-cyan-400/20 transform scale-105'
                : 'border-slate-600 bg-slate-800/20 hover:border-cyan-400'
            }`}
          >
            <div className="text-center">
              <div className="text-4xl font-bold text-cyan-400 mb-2">20</div>
              <h2 className="text-2xl font-bold text-white mb-4">Cálculo 20</h2>
              <p className="text-slate-300 mb-6">
                20 operaciones rápidas. Perfecto para entrenar tu velocidad mental.
              </p>
              <div className="inline-block px-6 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-lg font-semibold text-sm">
                Comenzar →
              </div>
            </div>
          </div>

          {/* Cálculo 100 */}
          <div
            onMouseEnter={() => setHoverMode(100)}
            onMouseLeave={() => setHoverMode(null)}
            onClick={() => onSelectMode(100)}
            className={`cursor-pointer p-8 rounded-2xl border-2 transition-all duration-300 ${
              hoverMode === 100
                ? 'border-blue-400 bg-slate-800/50 shadow-2xl shadow-blue-400/20 transform scale-105'
                : 'border-slate-600 bg-slate-800/20 hover:border-blue-400'
            }`}
          >
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-400 mb-2">100</div>
              <h2 className="text-2xl font-bold text-white mb-4">Cálculo 100</h2>
              <p className="text-slate-300 mb-6">
                100 operaciones desafiantes. Demuestra tu verdadera capacidad mental.
              </p>
              <div className="inline-block px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg font-semibold text-sm">
                Comenzar →
              </div>
            </div>
          </div>
        </div>

        {/* Leaderboard Button */}
        <div className="text-center space-y-3">
          <button
            onClick={onViewLeaderboard}
            className="inline-flex items-center gap-2 px-8 py-3 bg-slate-700/50 hover:bg-slate-600 border border-slate-600 text-white rounded-lg font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-slate-600/50 mr-3"
          >
            <BarChart3 className="w-5 h-5" />
            Ver Rankings
          </button>
          <button
            onClick={onViewAbout}
            className="inline-flex items-center gap-2 px-8 py-3 bg-slate-700/50 hover:bg-slate-600 border border-slate-600 text-white rounded-lg font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-slate-600/50"
          >
            <Info className="w-5 h-5" />
            Acerca de
          </button>
        </div>

        {/* Footer Info */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-4 text-center text-sm text-slate-400">
          <div>
            <div className="text-2xl font-bold text-cyan-400 mb-1">⚡</div>
            <p>Operaciones Aleatorias</p>
          </div>
          <div>
            <div className="text-2xl font-bold text-cyan-400 mb-1">⏱️</div>
            <p>Cronómetro Preciso</p>
          </div>
          <div>
            <div className="text-2xl font-bold text-cyan-400 mb-1">🏆</div>
            <p>Ranking Global</p>
          </div>
        </div>
      </div>
    </div>
  )
}
