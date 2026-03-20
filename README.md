# NeuroAgility - Entrena tu Mente

Una aplicación web moderna para entrenar tu velocidad mental resolviendo cálculos matemáticos. Elige entre **Cálculo 20** (20 operaciones) o **Cálculo 100** (100 operaciones) y compite por los mejores tiempos en el ranking global.

## 🎮 Características

- **Dos modos de juego**: Cálculo 20 y Cálculo 100
- **Operaciones variadas**: Sumas, restas y multiplicaciones de dificultad media
- **Cronómetro de alta precisión**: Incluye milisegundos
- **Sistema de ranking**: Top 10 para cada modo
- **Diseño responsivo**: Juega desde desktop o móvil
- **Interfaz moderna**: Paleta de colores profesional con acentos neón

## 🛠️ Tecnologías Utilizadas

- **React 18** - Librería de UI
- **Vite** - Bundler ultrarrápido
- **Tailwind CSS** - Estilos personalizados
- **Supabase** - Base de datos en tiempo real
- **Lucide Icons** - Iconos modernos

## 🚀 Instalación y Configuración

### 1. Requisitos previos

- Node.js 16+ instalado
- Una cuenta en [Supabase](https://supabase.com)

### 2. Clonar y instalar dependencias

```bash
cd NeuroAgility
npm install
```

### 3. Configurar Supabase

#### Crear un proyecto en Supabase

1. Ir a https://supabase.com
2. Crear un nuevo proyecto
3. Copiar la **URL del proyecto** y la **ANON KEY**

#### Crear la tabla de rankings

En el SQL Editor de Supabase, ejecutar:

```sql
CREATE TABLE rankings (
  id BIGSERIAL PRIMARY KEY,
  nickname TEXT NOT NULL,
  tiempo_ms BIGINT NOT NULL,
  modo_juego INTEGER NOT NULL,
  fecha TIMESTAMP DEFAULT now(),
  created_at TIMESTAMP DEFAULT now()
);

CREATE INDEX idx_rankings_modo_tiempo ON rankings(modo_juego, tiempo_ms);

ALTER TABLE rankings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read" ON rankings FOR SELECT USING (true);
CREATE POLICY "Allow public insert" ON rankings FOR INSERT WITH CHECK (true);
```

### 4. Configurar variables de entorno

Crear archivo `.env.local` en la raíz del proyecto:

```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

Reemplaza los valores con tus credenciales de Supabase.

## 🎯 Uso

### Desarrollo

```bash
npm run dev
```

La aplicación se abrirá en `http://localhost:5173`

### Build para producción

```bash
npm run build
npm run preview
```

## 🎮 Cómo Jugar

1. **Elige un modo**: Cálculo 20 o Cálculo 100
2. **Ingresa tu nickname**: Se guardará con tu puntuación
3. **Resuelve las operaciones**: Escribe la respuesta y presiona Enter
4. **Completa todas las operaciones**: El cronómetro se detiene automáticamente
5. **Consulta el ranking**: Ve tu posición en el Top 10

## 📊 Leaderboard

Cada modo tiene su propio ranking independiente:

- **Cálculo 20**: Top 10 tiempos más rápidos en 20 operaciones
- **Cálculo 100**: Top 10 tiempos más rápidos en 100 operaciones

Los tiempos se ordenan de menor a mayor (los más rápidos primero).

## 🎨 Paleta de Colores

- **Fondo**: Gradientes oscuros (Slate 900-800)
- **Acentos principales**: Cyan (#00d4ff) y Blue
- **Textos**: White y Slate 300
- **Acciones**: Gradientes Cyan→Blue

## 📱 Responsivo

La aplicación está totalmente optimizada para:
- 📱 Móviles (320px+)
- 💻 Tablets (768px+)
- 🖥️ Desktops (1024px+)

## 🔧 Estructura del Proyecto

```
NeuroAgility/
├── src/
│   ├── components/
│   │   ├── MenuScreen.jsx        # Pantalla de inicio
│   │   ├── NicknameInput.jsx     # Modal de ingreso de nickname
│   │   ├── GameScreen.jsx        # Pantalla del juego
│   │   ├── ResultsScreen.jsx     # Pantalla de resultados
│   │   └── LeaderboardScreen.jsx # Pantalla de rankings
│   ├── services/
│   │   ├── supabaseClient.js     # Configuración de Supabase
│   │   └── gameLogic.js          # Lógica del juego
│   ├── App.jsx                   # Componente principal
│   ├── main.jsx                  # Entry point
│   └── index.css                 # Estilos globales
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

## 🎯 Tips para Mejorar tu Puntuación

1. **Practica regularmente**: Familiarízate con los patrones de operaciones
2. **Mantén velocidad**: No sacrifiques exactitud por rapidez
3. **Cálculo 100**: Es más desafiante pero ofrece mayor bragging rights
4. **Compite**: Intenta superar los tiempos en el ranking

## 🐛 Troubleshooting

### La base de datos no conecta

- Verifica que `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY` sean correctas
- Revisa que la tabla `rankings` existe en Supabase
- Confirma que las políticas RLS están habilitadas

### El cronómetro no es preciso

- Utiliza navegadores modernos (Chrome 60+, Firefox 55+, Safari 12+)
- Asegúrate de tener suficientes recursos del sistema

### Las operaciones no avanzan

- Verifica que ingresaste la respuesta correcta
- Asegúrate de presionar Enter o el botón Enviar

## 📝 Licencia

Este proyecto es de código abierto y disponible bajo la licencia MIT.

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:

1. Hacer fork del proyecto
2. Crear una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abrir un Pull Request

## 📧 Contacto

¿Preguntas o sugerencias? ¡Abre un issue en el repositorio!

---

**¡Diviértete entrenando tu mente con NeuroAgility!** 🧠⚡
