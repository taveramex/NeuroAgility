# 📚 EJEMPLOS DE USO

## Ejemplo 1: Agregar una Nueva Operación

Si quieres agregar una nueva tipo de operación (ej: divisiones):

**Archivo**: `src/services/gameLogic.js`

```javascript
export const generateOperation = () => {
  const operations = ['+', '-', '*', '/']  // Agregar '/'
  const operation = operations[Math.floor(Math.random() * operations.length)]
  
  let num1, num2
  
  switch (operation) {
    // ... operaciones existentes ...
    case '/':
      num1 = Math.floor(Math.random() * 100) + 10  // 10-110
      num2 = Math.floor(Math.random() * 10) + 1    // 1-10
      break
  }
  
  const correctAnswer = Math.round(eval(`${num1} ${operation} ${num2}`))
  return { num1, num2, operation, correctAnswer }
}
```

## Ejemplo 2: Cambiar Paleta de Colores

**Archivo**: `tailwind.config.js`

```javascript
theme: {
  extend: {
    colors: {
      primary: '#0a0e27',        // Más oscuro
      neon: '#39ff14',           // Verde neón
      accent: '#ff006e',         // Pink
    },
  },
},
```

Luego actualiza en componentes:
```jsx
<div className="bg-gradient-to-r from-neon to-accent">
  Tu contenido aquí
</div>
```

## Ejemplo 3: Agregar Sonidos

Instala biblioteca:
```bash
npm install use-sound
```

**Archivo**: `src/components/GameScreen.jsx`

```javascript
import useSound from 'use-sound'
import correctSfx from '../sounds/correct.mp3'

export default function GameScreen(...) {
  const [playCorrect] = useSound(correctSfx)
  
  const handleSubmitAnswer = (e) => {
    // ...
    if (isCorrect) {
      playCorrect()  // Reproduce sonido
      // ... resto del código
    }
  }
}
```

## Ejemplo 4: Agregar Autenticación

**Archivo**: `src/services/supabaseClient.js`

```javascript
export const signUpUser = async (email, password) => {
  const { user, error } = await supabase.auth.signUp({
    email,
    password,
  })
  return { user, error }
}

export const loginUser = async (email, password) => {
  const { user, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })
  return { user, error }
}
```

## Ejemplo 5: Agregar Filtros en Leaderboard

**Archivo**: `src/components/LeaderboardScreen.jsx`

```javascript
const [timeFilter, setTimeFilter] = useState('week') // 'week', 'month', 'alltime'

const loadLeaderboards = async () => {
  let query = supabase.from('rankings').select()
  
  if (timeFilter === 'week') {
    const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
    query = query.gte('fecha', weekAgo.toISOString())
  }
  
  const data = await query.order('tiempo_ms', { ascending: true }).limit(10)
  setLeaderboard(data)
}
```

## Ejemplo 6: Multi-idioma

Instala:
```bash
npm install i18next react-i18next
```

**Archivo**: `src/i18n/translations.js`

```javascript
export const translations = {
  es: {
    menu: {
      title: 'NeuroAgility',
      calc20: 'Cálculo 20',
      calc100: 'Cálculo 100'
    }
  },
  en: {
    menu: {
      title: 'NeuroAgility',
      calc20: 'Calculation 20',
      calc100: 'Calculation 100'
    }
  }
}
```

## Ejemplo 7: Enviar Email con Resultado

```javascript
import sendgrid from '@sendgrid/mail'

export const sendResultEmail = async (email, results) => {
  sendgrid.setApiKey(process.env.SENDGRID_API_KEY)
  
  await sendgrid.send({
    to: email,
    from: 'noreply@neuroagility.com',
    subject: `¡Completaste Cálculo ${results.modoJuego}!`,
    html: `
      <h1>¡Felicidades!</h1>
      <p>Completaste en: ${results.tiempoFormato}</p>
      <p>Posición: ${results.posicion}/10</p>
    `
  })
}
```

## Ejemplo 8: Agregar Notificaciones Toast

Instala:
```bash
npm install react-hot-toast
```

**Archivo**: `src/components/GameScreen.jsx`

```javascript
import toast from 'react-hot-toast'

const handleGameEnd = async () => {
  try {
    await saveScore(nickname, finalTime, modoJuego)
    toast.success('¡Puntaje guardado!')
  } catch (error) {
    toast.error('Error guardando puntaje')
  }
}
```

## Ejemplo 9: Dark Mode Toggle

**Archivo**: `src/App.jsx`

```javascript
const [darkMode, setDarkMode] = useState(true)

return (
  <div className={darkMode ? 'dark' : 'light'}>
    {/* ... contenido ... */}
  </div>
)
```

## Ejemplo 10: Estadísticas Personales

**Archivo**: `src/components/StatsScreen.jsx`

```javascript
export const getUserStats = async (nickname) => {
  const { data } = await supabase
    .from('rankings')
    .select('*')
    .eq('nickname', nickname)
  
  return {
    totalJuegos: data.length,
    mejorTiempo20: Math.min(...data.filter(d => d.modo_juego === 20).map(d => d.tiempo_ms)),
    mejorTiempo100: Math.min(...data.filter(d => d.modo_juego === 100).map(d => d.tiempo_ms)),
    tiempoPromedio: Math.avg(...data.map(d => d.tiempo_ms))
  }
}
```

---

Estos ejemplos te muestran cómo extender NeuroAgility. ¡Diviértete creando! 🚀
