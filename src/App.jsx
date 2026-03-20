import React, { useState, useEffect } from 'react'
import MenuScreen from './components/MenuScreen'
import NicknameInput from './components/NicknameInput'
import GameScreen from './components/GameScreen'
import ResultsScreen from './components/ResultsScreen'
import LeaderboardScreen from './components/LeaderboardScreen'
import AboutScreen from './components/AboutScreen'
import { initializeDatabase } from './services/supabaseClient'

export default function App() {
  const [screen, setScreen] = useState('menu')
  const [selectedMode, setSelectedMode] = useState(null)
  const [nickname, setNickname] = useState(null)
  const [gameResults, setGameResults] = useState(null)

  useEffect(() => {
    // Inicializar base de datos
    initializeDatabase()
  }, [])

  const handleSelectMode = (mode) => {
    setSelectedMode(mode)
    setScreen('nickname')
  }

  const handleStartGame = (nick) => {
    setNickname(nick)
    setScreen('game')
  }

  const handleGameEnd = (results) => {
    setGameResults(results)
    setScreen('results')
  }

  const handlePlayAgain = () => {
    setNickname(null)
    setSelectedMode(null)
    setScreen('menu')
  }

  const handleBackHome = () => {
    setNickname(null)
    setSelectedMode(null)
    setGameResults(null)
    setScreen('menu')
  }

  const handleCancelNickname = () => {
    setSelectedMode(null)
    setScreen('menu')
  }

  const handleCancelGame = () => {
    setNickname(null)
    setSelectedMode(null)
    setScreen('menu')
  }

  const handleViewLeaderboard = () => {
    setScreen('leaderboard')
  }

  const handleViewAbout = () => {
    setScreen('about')
  }

  return (
    <>
      {screen === 'menu' && (
        <MenuScreen
          onSelectMode={handleSelectMode}
          onViewLeaderboard={handleViewLeaderboard}
          onViewAbout={handleViewAbout}
        />
      )}

      {screen === 'nickname' && selectedMode && (
        <NicknameInput
          modoJuego={selectedMode}
          onStart={handleStartGame}
          onCancel={handleCancelNickname}
        />
      )}

      {screen === 'game' && selectedMode && nickname && (
        <GameScreen
          nickname={nickname}
          modoJuego={selectedMode}
          onGameEnd={handleGameEnd}
          onCancel={handleCancelGame}
        />
      )}

      {screen === 'results' && gameResults && (
        <ResultsScreen
          results={gameResults}
          onBackHome={handleBackHome}
          onPlayAgain={handlePlayAgain}
        />
      )}

      {screen === 'leaderboard' && (
        <LeaderboardScreen onBackHome={handleBackHome} />
      )}

      {screen === 'about' && (
        <AboutScreen onBackHome={handleBackHome} />
      )}
    </>
  )
}
