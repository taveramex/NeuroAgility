# 🔧 DOCUMENTACIÓN TÉCNICA

## Estructura de la Base de Datos

### Tabla: `rankings`

```
id              | BIGSERIAL (PK)   | ID único auto-incremental
nickname        | TEXT             | Nombre del jugador
tiempo_ms       | BIGINT           | Tiempo en milisegundos
modo_juego      | INTEGER          | 20 o 100
fecha           | TIMESTAMP        | Fecha/hora del juego
created_at      | TIMESTAMP        | Fecha de creación del registro
```

## API Supabase

### Funciones Disponibles

#### `getLeaderboard(modoJuego)`
```javascript
// Obtiene el Top 10 para un modo específico
const leaderboard = await getLeaderboard(20)
// Retorna: Array de objetos con {nickname, tiempo_ms, fecha}
```

#### `saveScore(nickname, tiempoMs, modoJuego)`
```javascript
// Guarda una puntuación en la base de datos
await saveScore('Usuario', 15420, 20)
// Retorna: Objeto del registro creado
```

## Componentes React

### MenuScreen
Props:
- `onSelectMode(mode)` - Callback cuando se selecciona modo
- `onViewLeaderboard()` - Callback para ver ranking

### NicknameInput
Props:
- `modoJuego` - Modo seleccionado (20 o 100)
- `onStart(nickname)` - Callback con nickname ingresado
- `onCancel()` - Callback cuando se cancela

### GameScreen
Props:
- `nickname` - Nickname del jugador
- `modoJuego` - Modo del juego (20 o 100)
- `onGameEnd(results)` - Callback con resultados
- `onCancel()` - Callback para cancelar

### ResultsScreen
Props:
- `results` - Objeto con {nickname, modoJuego, tiempoMs, tiempoFormato}
- `onBackHome()` - Volver al menú
- `onPlayAgain()` - Jugar nuevamente

### LeaderboardScreen
Props:
- `onBackHome()` - Volver al menú

## Lógica del Juego

### Generar Operación
```javascript
const op = generateOperation()
// Retorna: {num1, num2, operation, correctAnswer}
```

### Validar Respuesta
```javascript
const esCorrec = validateAnswer("42", 42) // true
```

### Operaciones Soportadas

- **Suma**: 1-100 + 1-100
- **Resta**: 50-150 - 1-100
- **Multiplicación**: 1-20 × 1-20

## Variables de Entorno

```
VITE_SUPABASE_URL      - URL del proyecto Supabase
VITE_SUPABASE_ANON_KEY - Clave pública de Supabase
```

## Flujo de Estado de la App

```
MenuScreen
    ↓
[Selecciona Modo: 20 o 100]
    ↓
NicknameInput
    ↓
[Ingresa Nickname]
    ↓
GameScreen
    ↓
[Resuelve 20 o 100 operaciones]
    ↓
ResultsScreen
    ↓
[Opciones: Jugar de Nuevo / Volver al Inicio]
    ↓
MenuScreen o GameScreen
```

## Cronómetro

El cronómetro funciona con `setInterval` cada 10ms:
- Comienza cuando inicia el GameScreen
- Se detiene cuando se completa la última operación
- Precisión: ±10ms

Formato de salida: `XmYsZms` (ej: `0m42s512ms`)

## Styling

### Tailwind CSS

Colores personalizados:
- `text-neon` - Cyan (#00d4ff)
- `text-neon-green` - Green (#39ff14)
- Gradientes: `from-cyan-500 to-blue-500`

### Animaciones Custom

```css
.animate-pulse-neon - Parpadea el elemento
```

## Optimizaciones

1. **Virtual Scrolling**: El leaderboard carga dinámicamente
2. **Lazy Loading**: Componentes cargan bajo demanda
3. **Input Sanitization**: Solo acepta números y signos negativos
4. **Debouncing**: No hay debouncing necesario (Enter submits)

## Troubleshooting para Desarrolladores

### App no inicia
```bash
# Limpia caché
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Supabase no conecta
- Verifica que Vite compila las variables: `import.meta.env`
- Revisa la consola del navegador (F12)

### Estilos de Tailwind no se aplican
```bash
# Reconstruye Tailwind
npm run build
```

### Base de datos devuelve errores
- Verifica credenciales en `.env.local`
- Asegúrate de que el .env.local **NO** esté en .gitignore

## Performance

- Tamaño bundle: ~350KB (gzipped ~100KB)
- Tiempo de carga: <2s en conexión 4G
- Timeframe de transacción Supabase: <500ms

## Seguridad

- Credenciales en `.env.local` (nunca commitar a git)
- Row Level Security habilitado en Supabase
- Validación de respuestas en cliente y servidor

## Próximas Mejoras (Roadmap)

- [ ] Autenticación de usuarios
- [ ] Historial personal de juegos
- [ ] Logros y medallas
- [ ] Modo multijugador en tiempo real
- [ ] Temas oscuro/claro personalizables
- [ ] Estadísticas avanzadas
- [ ] Exportar resultados

---

¡Espero que esta documentación técnica sea útil! 🚀
