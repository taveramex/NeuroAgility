# ✅ CHECKLIST DE VERIFICACIÓN

## Antes de ir a Producción

### Configuración ✓
- [ ] Variables de entorno configuradas en `.env.local`
- [ ] Variables NO están commiteadas al git
- [ ] Proyecto Supabase creado
- [ ] Tabla `rankings` creada en Supabase
- [ ] Políticas RLS habilitadas

### Funcionalidad ✓
- [ ] Puedo seleccionar Cálculo 20
- [ ] Puedo seleccionar Cálculo 100
- [ ] Puedo ingresar un nickname
- [ ] El juego genera 20 operaciones para modo 20
- [ ] El juego genera 100 operaciones para modo 100
- [ ] El cronómetro cuenta en milisegundos
- [ ] Las respuestas se validan correctamente
- [ ] Advanza automáticamente a siguiente operación
- [ ] El puntaje se guarda en Supabase
- [ ] Puedo ver el ranking
- [ ] El ranking ordena por tiempo más rápido primero

### Interfaz ✓
- [ ] Diseño se ve bien en desktop
- [ ] Diseño se ve bien en tablet
- [ ] Diseño se ve bien en móvil
- [ ] Colores neón se ven bien
- [ ] Fuentes legibles
- [ ] Botones son clickeables
- [ ] Inputs funcionan correctamente

### Performance ✓
- [ ] La app carga rápido
- [ ] No hay lag en el input
- [ ] El cronómetro es preciso
- [ ] No hay memory leaks

### Errores ✓
- [ ] Error handling en Supabase
- [ ] Validación de nickname
- [ ] Validación de respuestas numéricas
- [ ] Mensajes de error claros

## Testing Manual

### Test 1: Jugar Cálculo 20
```
1. Seleccionar Cálculo 20
2. Ingresar nickname: "TestUser"
3. Resolver 20 operaciones correctamente
4. Verificar que aparezca en ranking
```

### Test 2: Jugar Cálculo 100
```
1. Seleccionar Cálculo 100
2. Ingresar nickname: "TestUser2"
3. Resolver 10 operaciones, 1 incorrecta, luego todas correctas
4. Verificar ranking ordenado
```

### Test 3: Validación de Entrada
```
1. Intentar jugar sin nickname
2. Intentar ingresar números inválidos
3. Intentar respuestas negativas en restas
4. Verificar que solo acepta números
```

### Test 4: Responsividad
```
1. Abrir en móvil (360px)
2. Abrir en tablet (768px)
3. Abrir en desktop (1920px)
4. Verificar que todo se ve correctamente
```

### Test 5: Leaderboard
```
1. Jugar varias partidas
2. Ver leaderboard
3. Verificar que aparecen los top 10
4. Verificar que están ordenados por tiempo
```

## Requisitos Mínimos

- Navegador moderno (Chrome 60+, Firefox 55+, Safari 12+, Edge 79+)
- Conexión a Internet
- JavaScript habilitado

## URLs Importantes

- Aplicación: http://localhost:5173
- Supabase Dashboard: https://app.supabase.com
- Documentación React: https://react.dev
- Documentación Tailwind: https://tailwindcss.com

## Logs Útiles

Para debugging, abre la consola (F12) y busca por:
- `Error guardando puntuación`
- `Error obteniendo leaderboard`
- `Error inicializando DB`

## Velocidades de Referencia

Tiempos esperados por número de operaciones:
- Cálculo 20: 15-90 segundos (principiantes: 45-90s)
- Cálculo 100: 60-300 segundos (principiantes: 120-300s)

## Notas de Seguridad

⚠️ **IMPORTANTE**:
- **NUNCA** commits credenciales de Supabase
- **NUNCA** publiques `.env.local`
- Usa `.gitignore` correctamente
- Para producción, configura variables en el hosting

## Problemas Comunes y Soluciones

| Problema | Solución |
|----------|----------|
| App no carga | Verifica firewall/port 5173 |
| Supabase connection error | Verifica `.env.local` |
| Rankings no guardan | Verifica RLS policies en Supabase |
| Input no responde | Intenta F5 refrescar |
| Estilos rotos | Ejecuta `npm run build` |

## Métricas de Exito

- [ ] 0 errores de consola
- [ ] <2s time to first interaction
- [ ] 100% de funcionalidades funcionan
- [ ] Responsive en todos los breakpoints
- [ ] Supabase conecta sin errores

---

¡Felicidades! Tu aplicación NeuroAgility está lista. 🎉
