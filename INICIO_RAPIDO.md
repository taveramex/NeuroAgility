# 🚀 GUÍA DE INICIO RÁPIDO

## ¡Bienvenido a NeuroAgility! 🧠⚡

Tu aplicación de entrenamiento mental está casi lista. Sigue estos pasos:

## 📦 Instalación (YA COMPLETADA ✅)

Las dependencias ya están instaladas. Si necesitas reinstalar:
```bash
npm install
```

## 🔧 Configuración Requerida

### 1. Configurar Supabase (IMPORTANTE)

Debes tener una base de datos para guardar los rankings:

📖 **Lee el archivo `SUPABASE_SETUP.md` para instrucciones detalladas**

En resumen:
1. Crear cuenta en https://supabase.com
2. Crear proyecto
3. Copiar credenciales
4. Crear tabla SQL
5. Actualizar `.env.local`

### 2. Actualizar `.env.local`

**Archivo**: `.env.local`

Reemplaza los valores:
```
VITE_SUPABASE_URL=https://tu-proyecto.supabase.co
VITE_SUPABASE_ANON_KEY=tu-clave-aqui
```

## ▶️ Ejecutar en Desarrollo

```bash
npm run dev
```

La app se abrirá en: http://localhost:5173

## 🎮 Características

- ✅ Cálculo 20 (20 operaciones)
- ✅ Cálculo 100 (100 operaciones)
- ✅ Sumas, restas y multiplicaciones
- ✅ Cronómetro de alta precisión
- ✅ Ranking Top 10
- ✅ Diseño responsivo
- ✅ Interfaz moderna con acentos neón

## 📱 Estructura del Proyecto

```
NeuroAgility/
├── src/
│   ├── components/      # Todos los componentes de UI
│   ├── services/        # Lógica de Supabase y juego
│   ├── App.jsx          # Componente principal
│   ├── main.jsx         # Entry point
│   └── index.css        # Estilos globales
├── .env.local           # ⚙️ CONFIGURA ESTO
├── package.json         # Dependencias
├── vite.config.js       # Config de Vite
├── tailwind.config.js   # Config de Tailwind
└── README.md            # Documentación completa
```

## 🎯 Próximos Pasos

1. **Configura Supabase** (Ver `SUPABASE_SETUP.md`)
2. **Ejecuta `npm run dev`**
3. **¡Juega y disfruta!**

## 📊 Componentes de la App

- **MenuScreen**: Pantalla principal, elige modo de juego
- **NicknameInput**: Modal para ingresar tu nombre
- **GameScreen**: La pantalla principal de juego
- **ResultsScreen**: Resumen después de jugar
- **LeaderboardScreen**: Ver los Top 10

## 🔥 Tips

- El juego detecta respuestas incorrectas automáticamente
- La respuesta puede ser negativa (restas)
- Enter = enviar respuesta rápidamente
- Cada puntaje se guarda en Supabase automáticamente
- El ranking es público y competitivo

## 🐛 Si Algo No Funciona

1. ¿El juego inicia pero no se guardan puntajes?
   → Verifica `.env.local` tenga credenciales correctas
   
2. ¿Error de conexión a Supabase?
   → Revisa que la tabla `rankings` existe en Supabase
   
3. ¿Las operaciones no avanzan?
   → Asegúrate de ingresar la respuesta correcta

## 📞 Ayuda

- Lee `README.md` para documentación completa
- Lee `SUPABASE_SETUP.md` para configurar la BD

## 🚢 Despliega a Internet

### Vercel (Más fácil)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Sube la carpeta 'dist' a Netlify
```

---

**¡Estás listo! Ahora configura Supabase y comienza a jugar.** 🎮⚡

*Preguntas? Revisa la documentación en README.md*
