# 📋 Guía de Configuración de Supabase

Esta guía te ayudará a configurar Supabase para que NeuroAgility funcione correctamente con la base de datos de rankings.

## Paso 1: Crear una Cuenta en Supabase

1. Accede a [https://supabase.com](https://supabase.com)
2. Haz clic en "Sign Up" (Registrarse)
3. Puedes usar GitHub, Google o email
4. Completa el registro

## Paso 2: Crear un Nuevo Proyecto

1. En el dashboard de Supabase, haz clic en "New Project"
2. Ingresa los siguientes datos:
   - **Project Name**: `neuroagility` (o el nombre que prefieras)
   - **Database Password**: Ingresa una contraseña fuerte
   - **Region**: Selecciona la más cercana a ti (ej: us-east-1)
3. Haz clic en "Create new project"

⏳ *Esto puede tomar unos minutos*

## Paso 3: Obtener Credenciales

Una vez creado el proyecto:

1. Ve a **Settings** → **API** en el menú izquierdo
2. Bajo "Project API keys" encontrarás:
   - **Project URL**: Cópialo (ejemplo: `https://abc123.supabase.co`)
   - **anon public**: Cópialo (es la ANON_KEY)

## Paso 4: Crear la Tabla de Rankings

1. En el menú izquierdo, ve a **SQL Editor**
2. Haz clic en "New Query"
3. Copia y pega el siguiente código:

```sql
-- Crear tabla rankings
CREATE TABLE rankings (
  id BIGSERIAL PRIMARY KEY,
  nickname TEXT NOT NULL,
  tiempo_ms BIGINT NOT NULL,
  modo_juego INTEGER NOT NULL CHECK (modo_juego IN (20, 100)),
  fecha TIMESTAMP DEFAULT now(),
  created_at TIMESTAMP DEFAULT now()
);

-- Crear índice para búsquedas rápidas
CREATE INDEX idx_rankings_modo_tiempo ON rankings(modo_juego, tiempo_ms);

-- Crear índice para búsquedas por nickname
CREATE INDEX idx_rankings_nickname ON rankings(nickname);

-- Habilitar Row Level Security
ALTER TABLE rankings ENABLE ROW LEVEL SECURITY;

-- Política: Permitir lectura pública
CREATE POLICY "Allow public read" ON rankings
  FOR SELECT
  USING (true);

-- Política: Permitir inserciones públicas
CREATE POLICY "Allow public insert" ON rankings
  FOR INSERT
  WITH CHECK (true);

-- Crear vista para obtener el Top 10 por modo
CREATE VIEW top_10_rankings_20 AS
SELECT nickname, tiempo_ms, fecha
FROM rankings
WHERE modo_juego = 20
ORDER BY tiempo_ms ASC
LIMIT 10;

CREATE VIEW top_10_rankings_100 AS
SELECT nickname, tiempo_ms, fecha
FROM rankings
WHERE modo_juego = 100
ORDER BY tiempo_ms ASC
LIMIT 10;
```

4. Haz clic en "Run" para ejecutar las queries

## Paso 5: Configurar Archivo .env.local

1. En la carpeta raíz de NeuroAgility, abre el archivo `.env.local`
2. Reemplaza los valores con tus credenciales:

```
VITE_SUPABASE_URL=https://abc123.supabase.co
VITE_SUPABASE_ANON_KEY=tu_anon_key_aqui
```

Ejemplo completo:
```
VITE_SUPABASE_URL=https://xyz789pqr.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

## Paso 6: Verificar la Conexión

1. En la terminal, ejecuta:
```bash
npm run dev
```

2. Abre tu navegador en `http://localhost:5173`

3. Intenta:
   - Jugar una partida corta
   - Completarla
   - Verificar que aparezca en el ranking

Si ves un error de conexión, revisa:
- ✅ Las credenciales en `.env.local` son correctas
- ✅ La tabla `rankings` existe en Supabase
- ✅ Las políticas RLS están habilitadas

## 🔒 Seguridad - Actualizar Políticas RLS (Opcional)

Por defecto, cualquiera puede ver y agregar puntajes. Si quieres restricciones:

1. En **Authentication** → **Policies** en Supabase
2. Puedes modificar las políticas según tus necesidades

Ejemplo para limitar a 1 puntaje por nickname por día:

```sql
CREATE POLICY "One score per nickname per day" ON rankings
  FOR INSERT
  WITH CHECK (
    NOT EXISTS (
      SELECT 1 FROM rankings r
      WHERE r.nickname = NEW.nickname
      AND r.modo_juego = NEW.modo_juego
      AND DATE(r.created_at) = CURRENT_DATE
    )
  );
```

## 📊 Monitorear la Base de Datos

En Supabase, puedes ver los datos en tiempo real:

1. Ve a **Table Editor**
2. Selecciona `rankings`
3. Verás todos los puntajes guardados

## 🚀 Desplegar a Producción

Cuando estés listo para publicar:

### Opción A: Vercel (Recomendado)

1. Instala Vercel CLI: `npm install -g vercel`
2. Ejecuta: `vercel`
3. Sigue las instrucciones
4. Agrega variables de entorno en Vercel dashboard

### Opción B: Netlify

1. Conecta tu repositorio GitHub a Netlify
2. Configura Build command: `npm run build`
3. Agrega variables de entorno

### Opción C: Build Local

```bash
npm run build
# Los archivos están en la carpeta 'dist'
# Sube a cualquier hosting estático
```

## 🆘 Solucionar Problemas

### Error: "Forbidden - you do not have access to this resource"

**Solución**: Las políticas RLS están demasiado restrictivas.
- Ve a **Authentication** → **Policies** en Supabase
- Verifica que existan las políticas "Allow public read" e "Allow public insert"

### Error: "Project not found"

**Solución**: La URL de Supabase es incorrecta
- Copia nuevamente desde **Settings** → **API** → **Project URL**

### Los puntajes no se guardan

**Solución**: 
- Verifica la consola de errores (F12)
- Comprueba que la tabla `rankings` existe
- Revisa que `VITE_SUPABASE_ANON_KEY` esté correcta

### El ranking muestra puntajes antiguos

**Solución**:
- Recarga la página (Ctrl+F5)
- Supabase realiza caché, puede tardar unos segundos

## 📞 Recursos Útiles

- [Documentación Supabase](https://supabase.com/docs)
- [Documentación React](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Vite](https://vitejs.dev)

---

¡Ahora estás listo para usar NeuroAgility! 🎮⚡
