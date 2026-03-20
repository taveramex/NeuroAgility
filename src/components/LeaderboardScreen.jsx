import React, { useState, useEffect } from 'react'
import { getLeaderboard } from '../services/supabaseClient'
import { formatTimeShort } from '../services/gameLogic'
import { Trophy, Home, TrendingUp } from 'lucide-react'

export default function LeaderboardScreen({ onBackHome }) {
  const [leaderboard20, setLeaderboard20] = useState([])
  const [leaderboard100, setLeaderboard100] = useState([])
  const [selectedMode, setSelectedMode] = useState(20)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadLeaderboards()
  }, [])

  const loadLeaderboards = async () => {
    setLoading(true)
    try {
      const [data20, data100] = await Promise.all([
        getLeaderboard(20),
        getLeaderboard(100)
      ])
      setLeaderboard20(data20)
      setLeaderboard100(data100)
    } catch (error) {
      console.error('Error cargando leaderboards:', error)
    } finally {
      setLoading(false)
    }
  }

  const currentLeaderboard = selectedMode === 20 ? leaderboard20 : leaderboard100
  const getMedalIcon = (position) => {
    switch (position) {
      case 0:
        return '🥇'
      case 1:
        return '🥈'
      case 2:
        return '🥉'
      default:
        return `${position + 1}º`
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4 md:p-8">
      <div className="w-full max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <Trophy className="w-12 h-12 text-yellow-400" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 mb-2">
            Rankings
          </h1>
          <p className="text-slate-300">Top 10 mejores tiempos</p>
        </div>

        {/* Mode Selector */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <button
            onClick={() => setSelectedMode(20)}
            className={`py-3 rounded-lg font-bold transition ${
              selectedMode === 20
                ? 'bg-cyan-500 text-white shadow-lg shadow-cyan-400/50'
                : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
            }`}
          >
            Cálculo 20
          </button>
          <button
            onClick={() => setSelectedMode(100)}
            className={`py-3 rounded-lg font-bold transition ${
              selectedMode === 100
                ? 'bg-blue-500 text-white shadow-lg shadow-blue-400/50'
                : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
            }`}
          >
            Cálculo 100
          </button>
        </div>

        {/* Leaderboard */}
        <div className="bg-slate-800/40 backdrop-blur border-2 border-slate-700 rounded-2xl p-6 md:p-8 mb-8">
          {loading ? (
            <div className="text-center py-12">
              <div className="w-12 h-12 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-slate-300">Cargando ranking...</p>
            </div>
          ) : currentLeaderboard.length === 0 ? (
            <div className="text-center py-12">
              <TrendingUp className="w-12 h-12 text-slate-500 mx-auto mb-4 opacity-50" />
              <p className="text-slate-400">No hay puntuaciones aún en este modo</p>
            </div>
          ) : (
            <div className="space-y-2">
              {currentLeaderboard.map((entry, index) => (
                <div
                  key={index}
                  className={`flex items-center justify-between p-4 rounded-lg border transition ${
                    index < 3
                      ? 'bg-gradient-to-r from-slate-700/50 to-slate-600/30 border-cyan-400/50'
                      : 'bg-slate-700/20 border-slate-600/50'
                  } hover:bg-slate-700/30`}
                >
                  <div className="flex items-center gap-4 flex-1">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold text-lg ${
                      index === 0
                        ? 'bg-yellow-500/20 text-yellow-400'
                        : index === 1
                        ? 'bg-slate-300/20 text-slate-300'
                        : index === 2
                        ? 'bg-orange-500/20 text-orange-400'
                        : 'bg-slate-600/30 text-slate-400'
                    }`}>
                      {getMedalIcon(index)}
                    </div>
                    <div>
                      <p className="font-semibold text-white text-lg">
                        {entry.nickname}
                      </p>
                      {entry.fecha && (
                        <p className="text-xs text-slate-400">
                          {new Date(entry.fecha).toLocaleDateString('es-ES', {
                            month: 'short',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`font-bold text-xl ${
                      index === 0
                        ? 'text-yellow-400'
                        : index === 1
                        ? 'text-cyan-400'
                        : index === 2
                        ? 'text-blue-400'
                        : 'text-white'
                    }`}>
                      {formatTimeShort(entry.tiempo_ms)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Action Button */}
        <div className="text-center">
          <button
            onClick={onBackHome}
            className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 hover:shadow-lg hover:shadow-cyan-400/50 text-white rounded-lg font-bold transition"
          >
            <Home className="w-5 h-5" />
            Volver al Inicio
          </button>
        </div>
      </div>
    </div>
  )
}
