import { createClient } from '@supabase/supabase-js'

// IMPORTANTE: Reemplaza estas variables con tus credenciales de Supabase
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || 'https://your-project.supabase.co'
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || 'your-anon-key'

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)

// Crear tabla de rankings
export const initializeDatabase = async () => {
  try {
    const { data, error } = await supabase
      .from('rankings')
      .select('*')
      .limit(1)

    if (error && error.message.includes('does not exist')) {
      console.log('Creando tabla rankings...')
      // La tabla debe crearse en el dashboard de Supabase con esta estructura:
      // - id (bigint, primary key)
      // - nickname (text)
      // - tiempo_ms (bigint)
      // - modo_juego (integer, 20 o 100)
      // - fecha (timestamp)
      // - created_at (timestamp)
    }
  } catch (error) {
    console.error('Error inicializando DB:', error)
  }
}

// Guardar resultado en la base de datos
export const saveScore = async (nickname, tiempoMs, modoJuego) => {
  try {
    const { data, error } = await supabase
      .from('rankings')
      .insert([
        {
          nickname,
          tiempo_ms: tiempoMs,
          modo_juego: modoJuego,
          fecha: new Date().toISOString(),
        }
      ])
      .select()

    if (error) throw error
    return data
  } catch (error) {
    console.error('Error guardando puntuación:', error)
    return null
  }
}

// Obtener top 10 para un modo específico
export const getLeaderboard = async (modoJuego) => {
  try {
    const { data, error } = await supabase
      .from('rankings')
      .select('nickname, tiempo_ms, fecha')
      .eq('modo_juego', modoJuego)
      .order('tiempo_ms', { ascending: true })
      .limit(10)

    if (error) throw error
    return data || []
  } catch (error) {
    console.error('Error obteniendo leaderboard:', error)
    return []
  }
}
