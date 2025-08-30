import { useState } from 'react'
import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || 'demo-key',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
})

export const useAI = () => {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  const generateAdCopy = async ({ productDescription, targetAudience, campaignObjective }) => {
    setIsLoading(true)
    setError(null)
    
    try {
      // Mock response for demo - replace with actual API call
      const mockResponse = {
        headlines: [
          `Transform Your ${productDescription} Experience Today`,
          `${targetAudience} Love This ${productDescription}`,
          `Get 50% More Results with Our ${productDescription}`,
          `The Future of ${productDescription} is Here`,
          `Join 10,000+ Happy ${targetAudience}`
        ],
        bodyTexts: [
          `Discover why ${targetAudience} choose our ${productDescription}. Start your free trial today and see results in 24 hours.`,
          `Revolutionary ${productDescription} designed specifically for ${targetAudience}. Limited time offer - get started now!`,
          `Stop struggling with outdated solutions. Our ${productDescription} helps ${targetAudience} achieve ${campaignObjective} faster.`,
          `Trusted by industry leaders. Our ${productDescription} delivers proven results for ${targetAudience}.`,
          `Transform your business with our award-winning ${productDescription}. Join thousands of successful ${targetAudience}.`
        ],
        creativePrompts: [
          `Professional ${targetAudience} using ${productDescription} with confident smile, modern office background`,
          `Split screen showing before/after results of using ${productDescription}, clean minimalist design`,
          `Happy ${targetAudience} celebrating success, vibrant colors, ${productDescription} prominently featured`,
          `Infographic style showing key benefits of ${productDescription} for ${targetAudience}`,
          `Product mockup of ${productDescription} with testimonials overlay, trust signals visible`
        ]
      }

      await new Promise(resolve => setTimeout(resolve, 2000)) // Simulate API delay
      return mockResponse

      // Uncomment for real API usage:
      /*
      const completion = await openai.chat.completions.create({
        model: "google/gemini-2.0-flash-001",
        messages: [
          {
            role: "system",
            content: "You are an expert ad copywriter. Generate high-converting ad copy variations."
          },
          {
            role: "user",
            content: `Generate 5 compelling ad headlines, 5 body texts, and 5 creative prompts for:
            Product: ${productDescription}
            Target Audience: ${targetAudience}
            Campaign Objective: ${campaignObjective}
            
            Return as JSON with headlines, bodyTexts, and creativePrompts arrays.`
          }
        ],
        max_tokens: 1000,
        temperature: 0.8
      })

      return JSON.parse(completion.choices[0].message.content)
      */
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setIsLoading(false)
    }
  }

  const generateInsights = async (campaignData) => {
    setIsLoading(true)
    setError(null)
    
    try {
      // Mock insights for demo
      const mockInsights = {
        audienceRecommendations: [
          "25-34 year old professionals show 3x higher conversion rates",
          "Mobile users engage 40% more with video creatives",
          "Weekend campaigns perform 25% better for your audience"
        ],
        optimizationSuggestions: [
          "Increase budget for Ad Set B by 30% - showing strong ROI",
          "Test new creative angle: problem-solution format",
          "Expand to similar audience: 'Marketing Managers 35-44'"
        ],
        performancePredictions: {
          expectedCTR: "2.4%",
          projectedCPA: "$12.50",
          confidenceScore: 85
        }
      }

      await new Promise(resolve => setTimeout(resolve, 1500))
      return mockInsights
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setIsLoading(false)
    }
  }

  return {
    generateAdCopy,
    generateInsights,
    isLoading,
    error
  }
}