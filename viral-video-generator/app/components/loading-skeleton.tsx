export function LoadingSkeleton() {
  return (
    <div className="space-y-4">
      {[1, 2, 3].map((i) => (
        <div key={i} className="card-base p-6 space-y-4 animate-pulse">
          <div className="flex items-start justify-between">
            <div className="flex-1 space-y-2">
              <div className="h-6 bg-secondary rounded-lg w-3/4"></div>
              <div className="h-4 bg-secondary rounded-lg w-full"></div>
            </div>
            <div className="w-8 h-8 bg-secondary rounded-lg flex-shrink-0"></div>
          </div>

          <div className="pt-2 border-t border-border space-y-2">
            <div className="h-4 bg-secondary rounded-lg w-32"></div>
            <div className="h-12 bg-secondary/50 rounded-lg"></div>
          </div>

          <div className="space-y-2">
            <div className="h-4 bg-secondary rounded-lg w-40"></div>
            <div className="h-16 bg-secondary/50 rounded-lg"></div>
          </div>

          <div className="space-y-2">
            <div className="h-4 bg-secondary rounded-lg w-32"></div>
            <div className="h-12 bg-secondary/50 rounded-lg"></div>
          </div>
        </div>
      ))}
    </div>
  )
}
