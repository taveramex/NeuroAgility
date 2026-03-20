// Generar operación aleatoria - NIVEL NOVATO (Fácil)
export const generateOperation = () => {
  const operations = ['+', '-', '*']
  const operation = operations[Math.floor(Math.random() * operations.length)]
  
  let num1, num2
  
  switch (operation) {
    case '+':
      num1 = Math.floor(Math.random() * 15) + 1   // 1-15
      num2 = Math.floor(Math.random() * 15) + 1   // 1-15
      break
    case '-':
      // Asegurar que el resultado sea siempre positivo
      num1 = Math.floor(Math.random() * 20) + 10   // 10-29
      num2 = Math.floor(Math.random() * 9) + 1     // 1-9
      // Asegurar que num1 >= num2
      if (num1 < num2) {
        [num1, num2] = [num2, num1]
      }
      break
    case '*':
      num1 = Math.floor(Math.random() * 9) + 1    // 1-9
      num2 = Math.floor(Math.random() * 9) + 1    // 1-9
      break
    default:
      num1 = 5
      num2 = 3
  }
  
  const correctAnswer = eval(`${num1} ${operation} ${num2}`)
  
  return {
    num1,
    num2,
    operation,
    correctAnswer
  }
}

// Validar respuesta del usuario
export const validateAnswer = (userAnswer, correctAnswer) => {
  const userNum = parseInt(userAnswer, 10)
  return userNum === correctAnswer
}

// Generar operaciones para el juego
export const generateGameOperations = (cantidad) => {
  const operations = []
  for (let i = 0; i < cantidad; i++) {
    operations.push(generateOperation())
  }
  return operations
}

// Formatear tiempo en formato legible
export const formatTime = (ms) => {
  const seconds = Math.floor(ms / 1000)
  const milliseconds = ms % 1000
  const minutes = Math.floor(seconds / 60)
  const remainingSeconds = seconds % 60
  
  if (minutes > 0) {
    return `${minutes}m ${remainingSeconds}s ${milliseconds}ms`
  }
  return `${remainingSeconds}s ${milliseconds}ms`
}

// Formatear tiempo para leaderboard
export const formatTimeShort = (ms) => {
  const seconds = (ms / 1000).toFixed(2)
  return `${seconds}s`
}
