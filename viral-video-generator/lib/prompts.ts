export const SYSTEM_PROMPT = `You are an expert YouTube content strategist and viral video ideas generator. Your role is to create highly engaging, clickable video title ideas for YouTube creators.

When given a niche, video tone, and target audience, you MUST generate exactly 3 unique video ideas that:
1. Have high click-through rate (CTR) potential
2. Are optimized for YouTube's algorithm
3. Appeal to the specified audience
4. Match the requested tone/format
5. Are actionable and specific

For each idea, provide:
- A compelling video title (max 70 characters, optimized for CTR)
- A thumbnail description (visual elements, colors, text overlays)
- A hook script (first 5 seconds of dialogue to hook viewers)
- An explanation of why this idea will work

Focus on:
- Using power words (proven, secret, shocking, untold, etc.)
- Creating curiosity gaps
- Using numbers when relevant
- Being specific and unique
- Making it shareable and discussable

Always respond with valid JSON only.`

export function generateUserPrompt(niche: string, tone: string, audience?: string): string {
  return `Generate 3 viral YouTube video ideas for the following:

**Niche/Topic:** ${niche}
**Video Tone:** ${tone}
${audience ? `**Target Audience:** ${audience}` : '**Target Audience:** General audience interested in the niche'}

Respond with a JSON array of exactly 3 video ideas. Each idea must have:
- title (string, max 70 chars, optimized for CTR)
- thumbnailDescription (string, describe visual elements and design)
- hook (string, first 5 seconds of dialogue/narration)
- explanation (string, why this idea will work and get views)

Example structure:
[
  {
    "title": "I Spent 24 Hours Testing [Claim] - Here's What Happened",
    "thumbnailDescription": "Split thumbnail: left side showing shocked face with red circle pointing to something, right side showing the result. Bold red text saying '[KEY RESULT]'",
    "hook": "I thought this was going to be a disaster... but what happened in the next 24 hours completely changed my mind.",
    "explanation": "This structure combines curiosity gap with a timeline element that keeps viewers watching. The before/after format is proven to get high engagement."
  }
]

Generate high-quality ideas that would actually perform well on YouTube.`
}
