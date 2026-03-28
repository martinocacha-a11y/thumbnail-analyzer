'use client'

import { useState } from 'react'
import { Header } from './components/header'
import { VideoIdeaForm, FormData } from './components/video-idea-form'
import { ResultCard } from './components/result-card'
import { LoadingSkeleton } from './components/loading-skeleton'
import { generateVideoIdeas } from '@/lib/api-client'
import { VideoIdea } from '@/lib/types'
import { AlertCircle, CheckCircle2 } from 'lucide-react'

export default function Home() {
  const [ideas, setIdeas] = useState<VideoIdea[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [lastRequest, setLastRequest] = useState<FormData | null>(null)

  const handleFormSubmit = async (formData: FormData) => {
    setIsLoading(true)
    setError(null)
    setLastRequest(formData)

    try {
      const response = await generateVideoIdeas({
        niche: formData.niche,
        tone: formData.tone,
        audience: formData.audience || undefined,
      })

      setIdeas(response.ideas || [])
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error desconocido'
      setError(errorMessage)
      setIdeas([])
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />

      <main className="flex-1">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          {/* Two Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Left Column - Form */}
            <div className="flex flex-col">
              <div className="space-y-2 mb-8">
                <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
                  Genera Ideas Virales
                </h2>
                <p className="text-base sm:text-lg text-muted-foreground">
                  Ingresa tu nicho y recibe 3 ideas de videos optimizadas para ir viral en YouTube
                </p>
              </div>

              <div className="card-base p-6 sm:p-8">
                <VideoIdeaForm onSubmit={handleFormSubmit} isLoading={isLoading} />
              </div>

              {/* Info Box */}
              <div className="mt-6 p-4 bg-card border border-border rounded-lg">
                <p className="text-sm text-muted-foreground">
                  💡 <strong>Pro tip:</strong> Cuanto más específico seas con tu nicho y público objetivo, mejores serán las ideas generadas.
                </p>
              </div>
            </div>

            {/* Right Column - Results */}
            <div className="flex flex-col">
              {ideas.length > 0 && (
                <div className="mb-6">
                  <div className="flex items-center gap-2 mb-4">
                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                    <h3 className="text-lg font-semibold text-foreground">
                      Ideas Generadas para: <span className="text-primary">{lastRequest?.niche}</span>
                    </h3>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Aquí están tus 3 ideas de videos virales. Haz clic en los botones de copiar para usar el contenido.
                  </p>
                </div>
              )}

              {error && (
                <div className="mb-6 p-4 bg-destructive/10 border border-destructive rounded-lg flex gap-3">
                  <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-destructive mb-1">Error</h4>
                    <p className="text-sm text-destructive/80">{error}</p>
                  </div>
                </div>
              )}

              {isLoading ? (
                <LoadingSkeleton />
              ) : ideas.length > 0 ? (
                <div className="space-y-4">
                  {ideas.map((idea, index) => (
                    <ResultCard
                      key={idea.id}
                      idea={idea}
                      index={index + 1}
                    />
                  ))}
                </div>
              ) : (
                !error && (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <div className="text-5xl mb-4">🎬</div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      Sin ideas aún
                    </h3>
                    <p className="text-sm text-muted-foreground max-w-sm">
                      Ingresa tu nicho y tono de video en el formulario para generar 3 ideas virales personalizadas
                    </p>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card/50 backdrop-blur-sm mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center">
          <p className="text-xs text-muted-foreground">
            © 2024 Viral Ideas Generator. Powered by Claude AI. Diseñado para creadores de YouTube.
          </p>
        </div>
      </footer>
    </div>
  )
}
