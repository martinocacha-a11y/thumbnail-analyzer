import { NextRequest, NextResponse } from 'next/server'
import { Anthropic } from '@anthropic-ai/sdk'
import { SYSTEM_PROMPT, generateUserPrompt } from '@/lib/prompts'
import { GenerateRequest, GenerateResponse, VideoIdea } from '@/lib/types'

// Initialize Anthropic client
const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
})

// Mock data for testing without API key
const MOCK_IDEAS: VideoIdea[] = [
  {
    id: '1',
    title: 'I Tested 5 Viral YouTube Hacks - Here\'s What Actually Worked',
    thumbnailDescription: 'Split thumbnail: left side shows a confused creator with red circle, right side shows the same creator smiling with ✓ checkmark. Bold yellow text saying "5 HACKS THAT WORK" with arrows pointing to each hack number.',
    hook: 'I spent 48 hours testing every viral hack I could find on YouTube, and honestly, most of them are completely fake... but these 5? They actually worked.',
    explanation: 'This combines skepticism with curiosity (audience wants to know which ones work), uses a number to increase clicks, and creates FOMO. The "here\'s what actually worked" angle is proven to get high engagement.'
  },
  {
    id: '2',
    title: 'The Real Reason Your Videos Aren\'t Going Viral (And How to Fix It)',
    thumbnailDescription: 'Dark background with a sad creator emoji in the center with a red X, then a shocked/excited creator with checkmark. Text overlay: "THE #1 MISTAKE" in contrasting bright yellow. Clean, minimal design with good contrast.',
    hook: 'You\'re probably making the same mistake I did with every single video... and it\'s the reason your content isn\'t blowing up. Let me show you what changed everything.',
    explanation: 'Educational value combined with personal journey creates trust. The problem-solution format is highly effective. Naming THE mistake makes viewers curious to see if they\'re making it too.'
  },
  {
    id: '3',
    title: 'YouTube Algorithm Exposed: 3 Secrets the Platform Doesn\'t Want You to Know',
    thumbnailDescription: 'Dramatic design with magnifying glass icon, broken lock symbolizing "secrets", and the number "3" prominently displayed. Color scheme: purple and gold for premium feel. Include subtle warning tape or alert symbol.',
    hook: 'YouTube doesn\'t officially talk about this, but I reverse-engineered the algorithm and found 3 things that directly impact whether your video goes viral or dies in recommendations.',
    explanation: 'Conspiracy-style angle (secrets, exposed) drives massive curiosity. Educational + insider feel. The number "3" is specific and makes it seem actionable. Reverse-engineering angle adds credibility.'
  }
]

export async function POST(request: NextRequest) {
  try {
    const body: GenerateRequest = await request.json()

    // Validate input
    if (!body.niche || !body.tone) {
      return NextResponse.json(
        { error: 'Niche and tone are required' },
        { status: 400 }
      )
    }

    // If no API key, return mock data (for development)
    if (!process.env.ANTHROPIC_API_KEY) {
      console.warn('No ANTHROPIC_API_KEY found, returning mock data')
      return NextResponse.json<GenerateResponse>({
        ideas: MOCK_IDEAS,
        timestamp: new Date().toISOString(),
      })
    }

    // Call Anthropic API
    const userPrompt = generateUserPrompt(body.niche, body.tone, body.audience)

    const message = await anthropic.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 1024,
      system: SYSTEM_PROMPT,
      messages: [
        {
          role: 'user',
          content: userPrompt,
        },
      ],
    })

    // Extract text content
    const responseText = message.content
      .filter((block) => block.type === 'text')
      .map((block) => (block.type === 'text' ? block.text : ''))
      .join('')

    // Parse JSON response
    let ideas: VideoIdea[]
    try {
      // Extract JSON from response (in case there's extra text)
      const jsonMatch = responseText.match(/\[[\s\S]*\]/)
      if (!jsonMatch) {
        throw new Error('No JSON found in response')
      }

      const parsed = JSON.parse(jsonMatch[0])

      // Transform response to our format
      ideas = parsed.map((idea: any, index: number) => ({
        id: String(index + 1),
        title: idea.title || '',
        thumbnailDescription: idea.thumbnailDescription || '',
        hook: idea.hook || '',
        explanation: idea.explanation || '',
      }))

      if (ideas.length === 0) {
        ideas = MOCK_IDEAS
      }
    } catch (parseError) {
      console.error('Failed to parse Claude response:', parseError)
      console.error('Response was:', responseText)
      // Fallback to mock data if parsing fails
      ideas = MOCK_IDEAS
    }

    return NextResponse.json<GenerateResponse>({
      ideas,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error('API Error:', error)

    const errorMessage = error instanceof Error ? error.message : 'Unknown error'

    return NextResponse.json(
      { error: `Failed to generate ideas: ${errorMessage}` },
      { status: 500 }
    )
  }
}
