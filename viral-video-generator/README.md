# Viral Video Ideas Generator

Una aplicación web moderna para generar ideas de videos virales optimizadas para YouTube, utilizando Claude AI.

## 🚀 Características

- ✨ Genera 3 ideas de videos virales personalizadas
- 🎯 Optimizadas para CTR (Click-Through Rate)
- 📺 Incluye títulos, miniaturas, hooks y explicaciones
- 🎨 UI moderna con tema oscuro por defecto
- ⚡ Respuestas rápidas con Claude 3.5 Sonnet
- 📱 Totalmente responsive (mobile, tablet, desktop)
- 💾 Copy-to-clipboard para cada elemento

## 🛠️ Tech Stack

- **Frontend**: Next.js 14 (App Router)
- **Estilos**: Tailwind CSS + Shadcn UI
- **Iconos**: Lucide React
- **IA**: Anthropic Claude 3.5 Sonnet
- **Lenguaje**: TypeScript

## 📋 Requisitos Previos

- Node.js 18+
- npm o yarn
- Clave API de Anthropic (gratuita en https://console.anthropic.com/)

## ⚙️ Instalación

1. **Clona o descarga el proyecto**
   ```bash
   cd viral-video-generator
   ```

2. **Instala dependencias**
   ```bash
   npm install
   ```

3. **Copia el archivo de ejemplo de variables de entorno**
   ```bash
   cp .env.example .env.local
   ```

4. **Agrega tu API Key de Anthropic**
   - Ve a https://console.anthropic.com/
   - Copia tu API Key
   - Abre `.env.local` y reemplaza el valor

   ```env
   ANTHROPIC_API_KEY=sk-ant-tu-clave-aqui
   ```

## 🚀 Ejecución

### Desarrollo
```bash
npm run dev
```

La app se abrirá en `http://localhost:3000`

### Build para Producción
```bash
npm run build
npm start
```

## 📖 Cómo Usar

1. Ingresa tu **nicho o tema** (ej: Productividad, Gaming, Belleza)
2. Selecciona el **tono del video** (Educativo, Entretenimiento, Vlog, etc)
3. (Opcional) Describe tu **público objetivo**
4. Haz clic en **"Generar Ideas Virales"**
5. Recibe 3 ideas con:
   - Título optimizado para CTR
   - Descripción de miniatura (thumbnail)
   - Hook para primeros 5 segundos
   - Explicación de por qué funcionará
6. Copia cualquier elemento con el botón de copiar

## 🎨 Personalización

### Cambiar el Prompt de Claude
Edita `/lib/prompts.ts` para ajustar cómo Claude genera las ideas.

### Agregar más tonos de video
En `app/components/video-idea-form.tsx`, modifica el array `TONES`.

### Cambiar colores
Edita las variables CSS en `app/layout.tsx` en la sección `<style>`.

## 🔒 Privacidad

- ✅ Todas las solicitudes van directamente a la API de Anthropic
- ✅ No se guardan datos en bases de datos
- ✅ Tu API Key se usa solo desde el servidor
- ✅ Para uso personal - no se comparten datos

## 📝 Notas

- **Sin API Key**: La app retorna datos mock para que pruebes la UI
- **Rate Limiting**: Por defecto, sin límite (puedes agregar después)
- **Base de Datos**: Opcionalmente, puedes agregar Prisma para guardar historial

## 🚀 Deploy en Vercel

1. Push a GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/tu-usuario/repo.git
   git push -u origin main
   ```

2. Ve a [Vercel](https://vercel.com/import) y conecta tu repositorio

3. Agrega variables de entorno en el dashboard de Vercel

## 🤝 Soporte

Para reportar bugs o sugerencias, crea un issue en GitHub.

## 📄 Licencia

MIT - Libre para uso personal y comercial
