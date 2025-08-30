import React, { useState } from 'react'
import { DashboardCard } from '../components/ui/DashboardCard'
import { Button } from '../components/ui/Button'
import { TextInput } from '../components/ui/TextInput'
import { AIResultsDisplay } from '../components/ui/AIResultsDisplay'
import { useAI } from '../hooks/useAI'
import { Sparkles, ArrowLeft } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export const NewCampaign = () => {
  const navigate = useNavigate()
  const { generateAdCopy, isLoading, error } = useAI()
  
  const [formData, setFormData] = useState({
    campaignName: '',
    productDescription: '',
    targetAudience: '',
    campaignObjective: 'conversions',
    budget: '',
    platform: 'facebook'
  })
  
  const [generatedContent, setGeneratedContent] = useState(null)
  const [step, setStep] = useState(1)

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleGenerateContent = async () => {
    try {
      const content = await generateAdCopy({
        productDescription: formData.productDescription,
        targetAudience: formData.targetAudience,
        campaignObjective: formData.campaignObjective
      })
      setGeneratedContent(content)
      setStep(2)
    } catch (err) {
      console.error('Failed to generate content:', err)
    }
  }

  const handleSaveCampaign = () => {
    // Mock save - in real app would call API
    alert('Campaign saved successfully!')
    navigate('/campaigns')
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <Button variant="outline" onClick={() => navigate('/campaigns')}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div>
          <h1 className="text-display text-gray-900">Create New Campaign</h1>
          <p className="text-gray-600 mt-2">Let AI help you create high-converting ad campaigns.</p>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="flex items-center space-x-4">
        <div className={`flex items-center space-x-2 ${step >= 1 ? 'text-primary' : 'text-gray-400'}`}>
          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 1 ? 'bg-primary text-white' : 'bg-gray-200'}`}>
            1
          </div>
          <span className="text-sm font-medium">Campaign Details</span>
        </div>
        <div className="w-8 h-px bg-gray-300"></div>
        <div className={`flex items-center space-x-2 ${step >= 2 ? 'text-primary' : 'text-gray-400'}`}>
          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 2 ? 'bg-primary text-white' : 'bg-gray-200'}`}>
            2
          </div>
          <span className="text-sm font-medium">AI Generated Content</span>
        </div>
      </div>

      {step === 1 && (
        <DashboardCard title="Campaign Configuration">
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <TextInput
                label="Campaign Name"
                name="campaignName"
                value={formData.campaignName}
                onChange={handleInputChange}
                placeholder="e.g., Holiday Sale Campaign"
              />
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Campaign Objective
                </label>
                <select
                  name="campaignObjective"
                  value={formData.campaignObjective}
                  onChange={handleInputChange}
                  className="block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                >
                  <option value="conversions">Conversions</option>
                  <option value="traffic">Traffic</option>
                  <option value="awareness">Brand Awareness</option>
                  <option value="engagement">Engagement</option>
                </select>
              </div>
            </div>

            <TextInput
              label="Product/Service Description"
              name="productDescription"
              value={formData.productDescription}
              onChange={handleInputChange}
              placeholder="Describe what you're promoting (e.g., productivity software for teams)"
            />

            <TextInput
              label="Target Audience"
              name="targetAudience"
              value={formData.targetAudience}
              onChange={handleInputChange}
              placeholder="Who is your ideal customer? (e.g., small business owners, marketing professionals)"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <TextInput
                label="Daily Budget ($)"
                name="budget"
                type="number"
                value={formData.budget}
                onChange={handleInputChange}
                placeholder="100"
              />
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Platform
                </label>
                <select
                  name="platform"
                  value={formData.platform}
                  onChange={handleInputChange}
                  className="block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                >
                  <option value="facebook">Facebook & Instagram</option>
                  <option value="google">Google Ads</option>
                  <option value="linkedin">LinkedIn</option>
                  <option value="twitter">Twitter</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end">
              <Button 
                onClick={handleGenerateContent}
                disabled={!formData.productDescription || !formData.targetAudience || isLoading}
              >
                {isLoading ? (
                  <>Generating...</>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4 mr-2" />
                    Generate AI Content
                  </>
                )}
              </Button>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-md p-4">
                <p className="text-sm text-red-600">{error}</p>
              </div>
            )}
          </div>
        </DashboardCard>
      )}

      {step === 2 && generatedContent && (
        <div className="space-y-6">
          <DashboardCard title="Campaign Summary" variant="compact">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div>
                <p className="text-gray-600">Campaign</p>
                <p className="font-medium">{formData.campaignName}</p>
              </div>
              <div>
                <p className="text-gray-600">Objective</p>
                <p className="font-medium capitalize">{formData.campaignObjective}</p>
              </div>
              <div>
                <p className="text-gray-600">Budget</p>
                <p className="font-medium">${formData.budget}/day</p>
              </div>
              <div>
                <p className="text-gray-600">Platform</p>
                <p className="font-medium capitalize">{formData.platform}</p>
              </div>
            </div>
          </DashboardCard>

          <AIResultsDisplay data={generatedContent} variant="creatives" />

          <div className="flex justify-between">
            <Button variant="outline" onClick={() => setStep(1)}>
              Back to Edit
            </Button>
            <Button onClick={handleSaveCampaign}>
              Save Campaign
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}