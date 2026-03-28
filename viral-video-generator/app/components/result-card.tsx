'use client'

import { useState } from 'react'
import { Copy, Check, Share2 } from 'lucide-react'

interface VideoIdea {
  id: string
  title: string
  thumbnailDescription: string
  hook: string
  explanation: string
}

interface ResultCardProps {
  idea: VideoIdea
  index: number
}

export function ResultCard({ idea, index }: ResultCardProps) {
  const [copied, setCopied] = useState<string | null>(null)

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text)
    setCopied(field)
    setTimeout(() => setCopied(null), 2000)
  }

  return (
    <div className="card-base p-6 space-y-4 hover:border-primary/50 transition-colors animate-slide-up">
      {/* Header with Index */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
            <span className="text-sm font-bold text-primary">#{index}</span>
          </div>
          <h3 className="text-lg font-bold text-foreground leading-snug line-clamp-2">
            {idea.title}
          </h3>
        </div>
        <button
          onClick={() => copyToClipboard(idea.title, 'title')}
          className="p-2 hover:bg-secondary rounded-lg transition-colors flex-shrink-0"
          title="Copiar título"
        >
          {copied === 'title' ? (
            <Check className="w-4 h-4 text-green-500" />
          ) : (
            <Copy className="w-4 h-4 text-muted-foreground" />
          )}
        </button>
      </div>

      {/* Thumbnail Description */}
      <div className="space-y-2 pt-2 border-t border-border">
        <div className="flex items-center justify-between">
          <h4 className="text-sm font-semibold text-foreground">Idea de Miniatura</h4>
          <button
            onClick={() => copyToClipboard(idea.thumbnailDescription, 'thumbnail')}
            className="p-1 hover:bg-secondary rounded transition-colors"
            title="Copiar descripción"
          >
            {copied === 'thumbnail' ? (
              <Check className="w-3 h-3 text-green-500" />
            ) : (
              <Copy className="w-3 h-3 text-muted-foreground" />
            )}
          </button>
        </div>
        <p className="text-sm text-muted-foreground bg-secondary/50 p-3 rounded-lg">
          {idea.thumbnailDescription}
        </p>
      </div>

      {/* Hook / Script */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <h4 className="text-sm font-semibold text-foreground">Hook (Primeros 5 segundos)</h4>
          <button
            onClick={() => copyToClipboard(idea.hook, 'hook')}
            className="p-1 hover:bg-secondary rounded transition-colors"
            title="Copiar hook"
          >
            {copied === 'hook' ? (
              <Check className="w-3 h-3 text-green-500" />
            ) : (
              <Copy className="w-3 h-3 text-muted-foreground" />
            )}
          </button>
        </div>
        <p className="text-sm text-muted-foreground bg-secondary/50 p-3 rounded-lg italic">
          "{idea.hook}"
        </p>
      </div>

      {/* Explanation */}
      <div className="space-y-2">
        <h4 className="text-sm font-semibold text-foreground">Por Qué Funcionará</h4>
        <p className="text-sm text-muted-foreground leading-relaxed">
          {idea.explanation}
        </p>
      </div>

      {/* Footer Actions */}
      <div className="flex items-center justify-between pt-4 border-t border-border">
        <p className="text-xs text-muted-foreground">
          Idea {index} de 3
        </p>
        <button className="p-2 hover:bg-secondary rounded-lg transition-colors text-muted-foreground hover:text-foreground">
          <Share2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}
