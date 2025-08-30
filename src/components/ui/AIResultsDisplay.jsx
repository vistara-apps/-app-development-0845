import React from 'react'
import { DashboardCard } from './DashboardCard'
import { Button } from './Button'
import { Copy, Heart } from 'lucide-react'

export const AIResultsDisplay = ({ data, variant = 'creatives', onSave }) => {
  if (variant === 'creatives') {
    return (
      <div className="space-y-6">
        <DashboardCard title="Generated Headlines">
          <div className="space-y-3">
            {data?.headlines?.map((headline, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                <span className="text-sm">{headline}</span>
                <Button size="sm" variant="outline">
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        </DashboardCard>

        <DashboardCard title="Generated Body Text">
          <div className="space-y-3">
            {data?.bodyTexts?.map((text, index) => (
              <div key={index} className="p-3 bg-gray-50 rounded-md">
                <p className="text-sm text-gray-700">{text}</p>
                <div className="flex justify-end mt-2">
                  <Button size="sm" variant="outline">
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </DashboardCard>

        <DashboardCard title="Creative Prompts">
          <div className="space-y-3">
            {data?.creativePrompts?.map((prompt, index) => (
              <div key={index} className="p-3 bg-gray-50 rounded-md">
                <p className="text-sm text-gray-700">{prompt}</p>
                <div className="flex justify-end mt-2">
                  <Button size="sm" variant="outline">
                    <Heart className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </DashboardCard>
      </div>
    )
  }

  if (variant === 'insights') {
    return (
      <div className="space-y-6">
        <DashboardCard title="Audience Recommendations">
          <ul className="space-y-2">
            {data?.audienceRecommendations?.map((rec, index) => (
              <li key={index} className="text-sm text-gray-700 flex items-start">
                <span className="w-2 h-2 bg-accent rounded-full mt-2 mr-3 flex-shrink-0"></span>
                {rec}
              </li>
            ))}
          </ul>
        </DashboardCard>

        <DashboardCard title="Optimization Suggestions">
          <ul className="space-y-2">
            {data?.optimizationSuggestions?.map((suggestion, index) => (
              <li key={index} className="text-sm text-gray-700 flex items-start">
                <span className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0"></span>
                {suggestion}
              </li>
            ))}
          </ul>
        </DashboardCard>

        <DashboardCard title="Performance Predictions">
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-primary">{data?.performancePredictions?.expectedCTR}</p>
              <p className="text-sm text-gray-600">Expected CTR</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-accent">{data?.performancePredictions?.projectedCPA}</p>
              <p className="text-sm text-gray-600">Projected CPA</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-700">{data?.performancePredictions?.confidenceScore}%</p>
              <p className="text-sm text-gray-600">Confidence</p>
            </div>
          </div>
        </DashboardCard>
      </div>
    )
  }

  return null
}