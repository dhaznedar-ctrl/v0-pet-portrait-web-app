// AI Provider Interface and Gemini Implementation
// TODO: Add more providers as needed (OpenAI DALL-E, Stable Diffusion, etc.)

export interface GenerateImageOptions {
  imageUrl: string
  productId: string
  styleId: string
  systemPrompt: string
  userPrompt: string
  model?: string
}

export interface GenerateImageResult {
  success: boolean
  outputBuffer?: Buffer
  outputMimeType?: string
  error?: string
}

export interface AIProvider {
  generateImage(options: GenerateImageOptions): Promise<GenerateImageResult>
}

// Gemini Image Generation Provider
export class GeminiProvider implements AIProvider {
  private apiKey: string
  private baseUrl = 'https://generativelanguage.googleapis.com/v1beta'

  constructor(apiKey: string) {
    this.apiKey = apiKey
  }

  async generateImage(options: GenerateImageOptions): Promise<GenerateImageResult> {
    const model = options.model || 'gemini-2.0-flash-exp'

    try {
      // Fetch the source image and convert to base64
      const imageResponse = await fetch(options.imageUrl)
      if (!imageResponse.ok) {
        throw new Error('Failed to fetch source image')
      }

      const imageBuffer = await imageResponse.arrayBuffer()
      const imageBase64 = Buffer.from(imageBuffer).toString('base64')
      const imageMimeType = imageResponse.headers.get('content-type') || 'image/jpeg'

      // Construct the prompt for pet portrait generation
      const fullPrompt = `${options.systemPrompt}

${options.userPrompt}

Generate a beautiful artistic portrait of the pet in this image. Maintain the pet's likeness and unique features while applying the artistic style.`

      // Call Gemini API
      const response = await fetch(
        `${this.baseUrl}/models/${model}:generateContent?key=${this.apiKey}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  {
                    text: fullPrompt,
                  },
                  {
                    inline_data: {
                      mime_type: imageMimeType,
                      data: imageBase64,
                    },
                  },
                ],
              },
            ],
            generationConfig: {
              responseModalities: ['image', 'text'],
              responseMimeType: 'image/png',
            },
          }),
        }
      )

      if (!response.ok) {
        const errorText = await response.text()
        console.error('Gemini API error:', errorText)
        throw new Error(`Gemini API error: ${response.status}`)
      }

      const data = await response.json()

      // Extract the generated image from the response
      const candidates = data.candidates
      if (!candidates || candidates.length === 0) {
        throw new Error('No image generated')
      }

      const parts = candidates[0].content?.parts
      if (!parts || parts.length === 0) {
        throw new Error('No content in response')
      }

      // Find the image part
      const imagePart = parts.find((part: any) => part.inline_data)
      if (!imagePart || !imagePart.inline_data) {
        throw new Error('No image data in response')
      }

      const outputBuffer = Buffer.from(imagePart.inline_data.data, 'base64')
      const outputMimeType = imagePart.inline_data.mime_type || 'image/png'

      return {
        success: true,
        outputBuffer,
        outputMimeType,
      }
    } catch (error) {
      console.error('Image generation error:', error)
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      }
    }
  }
}

// Factory function to get the appropriate provider
export function getAIProvider(): AIProvider {
  const apiKey = process.env.GEMINI_API_KEY
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY environment variable is required')
  }
  return new GeminiProvider(apiKey)
}
