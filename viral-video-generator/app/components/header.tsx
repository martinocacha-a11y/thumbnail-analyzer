import { Sparkles } from 'lucide-react'

export function Header() {
  return (
    <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary rounded-lg">
              <Sparkles className="w-6 h-6 text-primary-foreground" />
            </div>
            <div className="flex flex-col">
              <h1 className="text-xl font-bold text-foreground">Viral Ideas</h1>
              <p className="text-xs text-muted-foreground">YouTube Video Generator</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm text-muted-foreground">Powered by Claude</p>
          </div>
        </div>
      </div>
    </header>
  )
}
