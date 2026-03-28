'use client'

import { useState } from 'react'
import { Zap, Loader2 } from 'lucide-react'

const TONES = [
  'Educativo',
  'Entretenimiento',
  'Documental',
  'Vlog',
  'Tutorial',
  'Crítica/Review',
  'Investigación',
  'Motivacional',
]

interface VideoIdeaFormProps {
  onSubmit: (data: FormData) => void
  isLoading: boolean
}

export interface FormData {
  niche: string
  tone: string
  audience: string
}

export function VideoIdeaForm({ onSubmit, isLoading }: VideoIdeaFormProps) {
  const [niche, setNiche] = useState('')
  const [tone, setTone] = useState('Educativo')
  const [audience, setAudience] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!niche.trim()) {
      alert('Por favor ingresa un nicho o tema')
      return
    }

    onSubmit({ niche: niche.trim(), tone, audience: audience.trim() })
  }

  return (
    <form onSubmit={handleSubmit} className="w-full space-y-6">
      {/* Niche Input */}
      <div className="space-y-2">
        <label htmlFor="niche" className="text-sm font-medium text-foreground">
          Nicho o Tema Principal
        </label>
        <input
          id="niche"
          type="text"
          placeholder="ej: Productividad, Gaming, Programación, Belleza..."
          value={niche}
          onChange={(e) => setNiche(e.target.value)}
          disabled={isLoading}
          className="input-base w-full text-base disabled:opacity-50 disabled:cursor-not-allowed"
        />
        <p className="text-xs text-muted-foreground">
          Describe el tema principal de tu canal o contenido
        </p>
      </div>

      {/* Tone Select */}
      <div className="space-y-2">
        <label htmlFor="tone" className="text-sm font-medium text-foreground">
          Tono del Video
        </label>
        <select
          id="tone"
          value={tone}
          onChange={(e) => setTone(e.target.value)}
          disabled={isLoading}
          className="input-base w-full text-base disabled:opacity-50 disabled:cursor-not-allowed bg-input"
        >
          {TONES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
        <p className="text-xs text-muted-foreground">
          Selecciona el estilo o formato de tu contenido
        </p>
      </div>

      {/* Audience/Keywords */}
      <div className="space-y-2">
        <label htmlFor="audience" className="text-sm font-medium text-foreground">
          Público Objetivo o Palabras Clave (Opcional)
        </label>
        <textarea
          id="audience"
          placeholder="ej: Programadores junior, personas de 25-35 años, principiantes en inversión..."
          value={audience}
          onChange={(e) => setAudience(e.target.value)}
          disabled={isLoading}
          rows={3}
          className="input-base w-full text-base resize-none disabled:opacity-50 disabled:cursor-not-allowed"
        />
        <p className="text-xs text-muted-foreground">
          Proporciona detalles sobre tu audiencia para ideas más personalizadas
        </p>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isLoading || !niche.trim()}
        className="btn-primary w-full gap-2 text-base font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isLoading ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            Generando Ideas...
          </>
        ) : (
          <>
            <Zap className="w-5 h-5" />
            Generar Ideas Virales
          </>
        )}
      </button>
    </form>
  )
}
