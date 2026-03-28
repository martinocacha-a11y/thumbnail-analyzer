# 🔥 YouTube Channel Outliers Analyzer

Una aplicación web profesional para identificar videos con rendimiento excepcional ("outliers") en cualquier canal de YouTube, utilizando análisis estadístico y visualización interactiva.

## ✨ Características

- 🎯 **Análisis Estadístico Robusto**: Identifica outliers usando la mediana como medida robusta
- 🔴⚪ **Diseño Ecotronk**: Interfaz moderna con paleta de colores rojo y blanco
- 📊 **Visualizaciones Interactivas**: Gráficos de dispersión con Plotly
- 📈 **KPIs Detallados**: Métricas clave en tiempo real
- 🔗 **Integración YouTube API v3**: Acceso directo a datos del canal
- ⚡ **Manejo de Errores**: Validaciones completas y mensajes claros
- 📱 **Responsive Design**: Funciona en desktop y tablet

## 🛠️ Requisitos Previos

- **Python 3.8+**
- **pip** (gestor de paquetes)
- **YouTube Data API Key** (gratuita)
- Conexión a Internet

## 📦 Instalación

### Paso 1: Clonar o descargar el proyecto

```bash
cd "D:\Claude Code\youtube-outliers-analyzer"
```

### Paso 2: Crear un entorno virtual (recomendado)

**En Windows (CMD):**
```bash
python -m venv venv
venv\Scripts\activate
```

**En Windows (PowerShell):**
```bash
python -m venv venv
.\venv\Scripts\Activate.ps1
```

**En macOS/Linux:**
```bash
python3 -m venv venv
source venv/bin/activate
```

### Paso 3: Instalar dependencias

```bash
pip install -r requirements.txt
```

### Paso 4: Obtener YouTube API Key

#### Opción A: Obtener API Key Gratuita (Recomendado)

1. Ve a [Google Cloud Console](https://console.cloud.google.com/)
2. Crea un nuevo proyecto:
   - Haz clic en "Seleccionar un proyecto" → "Nuevo proyecto"
   - Nombre: `YouTube Analyzer` (o el que prefieras)
   - Haz clic en "Crear"

3. Habilita YouTube Data API v3:
   - Ve a "APIs y servicios" → "Biblioteca"
   - Busca "YouTube Data API v3"
   - Haz clic en ella → "Habilitar"

4. Crea credenciales (API Key):
   - Ve a "APIs y servicios" → "Credenciales"
   - Haz clic en "+ CREAR CREDENCIALES"
   - Selecciona "API Key"
   - Copia tu API Key (comienza con `AIzaSy...`)

5. (Opcional) Restringe tu API Key:
   - En "Credenciales", haz clic en tu API Key
   - Bajo "Restricción de API", selecciona "YouTube Data API v3"
   - Haz clic en "Guardar"

#### Opción B: Usar archivo `.env` (Avanzado)

1. Copia `.env.example` a `.env`:
   ```bash
   cp .env.example .env
   ```

2. Edita `.env` y agrega tu API Key:
   ```
   YOUTUBE_API_KEY=AIzaSy...
   ```

3. En la app, deja el campo de API Key vacío para usar la variable de entorno

## 🚀 Ejecutar la Aplicación

```bash
streamlit run app.py
```

La aplicación se abrirá automáticamente en tu navegador en `http://localhost:8501`

## 📖 Cómo Usar

### 1. Ingresa el Canal

En la barra lateral izquierda (⚙️ Configuración):
- **Handle del Canal**: Escribe `@nombre` (ej: `@Google`)
- **O ID del Canal**: Escribe el ID completo (ej: `UCxxxxxxxxxxxxxx`)

Para encontrar el handle/ID de un canal:
1. Ve al canal en YouTube
2. El handle está en la URL: `youtube.com/@nombre`
3. Para obtener el ID, usa [este herramienta](https://www.youtube.com/c/codesourcegoogle/about) y mira la URL

### 2. Ingresa tu API Key

- Pega tu YouTube API Key en el campo "🔑 YouTube API Key"
- Los caracteres se ocultarán por seguridad

### 3. Configura los Parámetros (Opcional)

- **Máximo de videos**: 20-100 (default: 50)
  - Más videos = análisis más preciso pero más lento

- **Umbral de Outlier**: 1.5-5.0x (default: 2.5x)
  - Un video es outlier si tiene X veces la mediana de vistas
  - Valores altos: menos outliers detectados (más estricto)
  - Valores bajos: más outliers detectados (menos estricto)

### 4. Haz clic en "🚀 Analizar Canal"

La app realizará:
1. ✅ Búsqueda del canal
2. ✅ Descarga de videos
3. ✅ Obtención de estadísticas
4. ✅ Análisis de outliers
5. ✅ Generación de visualizaciones

### 5. Analiza los Resultados

**KPIs (Tarjetas Superiores):**
- Total de videos analizados
- Mediana de vistas (punto de referencia)
- Cantidad de outliers encontrados

**Gráfico de Dispersión:**
- Eje X: Fecha de publicación
- Eje Y: Número de vistas
- Puntos grises: Videos normales
- Puntos rojos 🔥: Outliers detectados
- Línea roja punteada: Mediana

**Tabla de Outliers:**
- Título del video (clickeable)
- Número de vistas
- Número de likes
- Número de comentarios
- Rendimiento relativo (ej: 3.2x la media)

**Sección Expandible:**
- Ver todos los videos analizados
- Filtrados por estado (Outlier o Normal)

## 📊 Ejemplo de Interpretación

Si el análisis muestra:
```
Total de Videos: 50
Mediana de Vistas: 10,000
Outliers Encontrados: 3 (6%)
Umbral: 2.5x → 25,000 vistas
```

Significa que:
- De 50 videos, 3 tuvieron más de 25,000 vistas
- Estos 3 videos tuvieron al menos 2.5x más vistas que la mediana
- Son videos con rendimiento excepcional para el canal

## 🔍 Interpretación de Resultados

### ¿Qué es un Outlier?

Un outlier es un video que se comporta de manera **significativamente diferente** al resto:
- Tiene más vistas que lo "normal" para el canal
- Podría indicar: contenido viral, trending topic, o cambio en estrategia

### ¿Por qué usar la Mediana?

La mediana es más robusta que el promedio:
- No se distorsiona por videos extremadamente populares
- Mejor para detectar cambios reales en tendencias
- Más representativa del rendimiento "típico"

### Casos de Uso

1. **Identificar Contenido Exitoso**: ¿Qué temas generan outliers?
2. **Optimizar Estrategia**: Replica características de outliers
3. **Monitorear Cambios**: Detecta cambios en rendimiento del canal
4. **Benchmarking**: Compara rendimiento inter-canales
5. **Análisis Viral**: Identifica vídeos inesperadamente populares

## 🐛 Solucionar Problemas

### Error: "Canal no encontrado"
- ✅ Verifica que el handle sea correcto (ej: `@Google` no `Google`)
- ✅ O usa el ID completo del canal (UCxxxxxxxxxxxxxx)
- ✅ Algunos canales pueden no permitir acceso a través de API

### Error: "401 Unauthorized" o "403 Forbidden"
- ✅ Verifica que tu API Key sea válida
- ✅ Asegúrate de que YouTube Data API v3 esté habilitada
- ✅ Copia tu clave exactamente sin espacios

### Error: "API Key is invalid"
- ✅ Espera unos minutos después de crear la clave (puede tomar tiempo para activarse)
- ✅ Regenera la API Key en Google Cloud Console
- ✅ Asegúrate de no tener caracteres especiales

### La app es lenta
- ✅ Reduce el número máximo de videos (20-30 es más rápido)
- ✅ Los límites de cuota de la API pueden afectar la velocidad
- ✅ Intenta más tarde si has alcanzado cuota diaria

### No veo outliers
- ✅ Reduce el umbral (ej: de 2.5x a 2.0x o 1.5x)
- ✅ Algunos canales pueden tener videos muy consistentes
- ✅ Aumenta el número de videos analizados

## 📊 Límites y Cuota

**YouTube API v3 (Tier Gratuito):**
- **Cuota diaria**: 10,000 unidades
- **Costo por operación**: ~100-200 unidades
- **Análisis por día**: ~50-100 canales (con 50 videos cada uno)

**Cálculo de cuota:**
```
Cuota por análisis = 200 + (N_videos × 2)
Donde N_videos es el número de videos analizados

Ejemplo: 50 videos = 200 + 100 = 300 unidades
```

Si necesitas más análisis, solicita cuota adicional en Google Cloud Console.

## 🔐 Seguridad

- **Nunca compartas tu API Key** públicamente
- **No commitees** tu `.env` con la API Key (ya está en `.gitignore`)
- Usa **restricciones de API** en Google Cloud Console
- Limita el acceso a "YouTube Data API v3" solamente

## 📝 Estructura del Código

```
app.py
├── 📌 Configuración inicial (Streamlit, colores, logging)
├── 🔧 Funciones principales
│   ├── get_channel_id_from_handle()     # Handle → Channel ID
│   ├── get_channel_videos()              # Obtener videos del canal
│   ├── get_video_statistics()            # Obtener vistas, likes, comentarios
│   ├── identify_outliers()               # Lógica de outliers
│   └── create_scatter_plot()             # Gráfico interactivo
├── 🎨 Interfaz de Usuario
│   ├── Sidebar (configuración)
│   ├── Botón de análisis
│   └── Área principal (resultados)
└── 🔄 Lógica principal
    ├── Validaciones
    ├── Llamadas a API
    ├── Procesamiento de datos
    └── Visualización de resultados
```

## 🎨 Paleta de Colores (Ecotronk)

| Color | Código | Uso |
|-------|--------|-----|
| Rojo Primario | `#FF0000` | Títulos, botones, outliers |
| Rojo Claro | `#FF3333` | Hover effects |
| Blanco | `#FFFFFF` | Texto principal |
| Gris Claro | `#D3D3D3` | Puntos normales |
| Negro | `#0A0A0A` | Fondo |
| Gris Oscuro | `#1a1a1a` | Fondos secundarios |

## 🚀 Mejoras Futuras

- [ ] Exportar resultados a PDF/Excel
- [ ] Análisis de tendencias en el tiempo
- [ ] Comparación entre canales
- [ ] Machine Learning para predicción
- [ ] Base de datos para histórico
- [ ] Autenticación de usuarios
- [ ] API propia para integración

## 📚 Recursos

- [YouTube Data API v3 Docs](https://developers.google.com/youtube/v3)
- [Streamlit Documentation](https://docs.streamlit.io/)
- [Pandas Documentation](https://pandas.pydata.org/)
- [Plotly Documentation](https://plotly.com/python/)

## 📄 Licencia

Este proyecto es de código abierto y está disponible para uso personal y educativo.

## 👤 Autor

Desarrollado por: **Senior Data Analytics Developer**

Especializaciones:
- Python & Data Analysis
- Statistical Analysis & Outlier Detection
- Web Applications with Streamlit
- API Integration (YouTube, Google Cloud)

---

## 🤝 Soporte

Si encuentras problemas o tienes sugerencias:
1. Verifica que hayas seguido todos los pasos
2. Consulta la sección "Solucionar Problemas"
3. Revisa que tu API Key sea válida
4. Intenta con un canal diferente para descartar problemas específicos

---

**¡Disfruta analizando canales de YouTube! 🔥📺**
