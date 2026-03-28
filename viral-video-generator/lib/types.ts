export interface VideoIdea {
  id: string
  title: string
  thumbnailDescription: string
  hook: string
  explanation: string
}

export interface GenerateRequest {
  niche: string
  tone: string
  audience?: string
}

export interface GenerateResponse {
  ideas: VideoIdea[]
  timestamp: string
}
