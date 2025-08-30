import React, { useState } from 'react'
import { DashboardCard } from '../components/ui/DashboardCard'
import { Button } from '../components/ui/Button'
import { AIResultsDisplay } from '../components/ui/AIResultsDisplay'
import { useAI } from '../hooks/useAI'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts'
import { Calendar, Download, Brain } from 'lucide-react'

export const Analytics = () => {
  const { generateInsights, isLoading } = useAI()
  const [insights, setInsights] = useState(null)
  const [timeRange, setTimeRange] = useState('7d')

  const performanceData = [
    { name: 'Mon', spend: 120, conversions: 8, ctr: 2.1 },
    { name: 'Tue', spend: 150, conversions: 12, ctr: 2.4 },
    { name: 'Wed', spend: 180, conversions: 15, ctr: 2.8 },
    { name: 'Thu', spend: 140, conversions: 10, ctr: 2.2 },
    { name: 'Fri', spend: 200, conversions: 18, ctr: 3.1 },
    { name: 'Sat', spend: 160, conversions: 14, ctr: 2.6 },
    { name: 'Sun', spend: 130, conversions: 9, ctr: 2.3 },
  ]

  const handleGenerateInsights = async () => {
    try {
      const result = await generateInsights({ performanceData, timeRange })
      setInsights(result)
    } catch (err) {
      console.error('Failed to generate insights:', err)
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-display text-gray-900">Analytics</h1>
          <p className="text-gray-600 mt-2">Deep insights into your campaign performance and AI-powered recommendations.</p>
        </div>
        <div className="flex items-center space-x-3">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
          </select>
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Performance Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <DashboardCard title="Daily Spend & Conversions">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis yAxisId="left" />
              <YAxis yAxisId="right" orientation="right" />
              <Tooltip />
              <Bar yAxisId="left" dataKey="spend" fill="hsl(210 90% 50%)" name="Spend ($)" />
              <Bar yAxisId="right" dataKey="conversions" fill="hsl(160 70% 45%)" name="Conversions" />
            </BarChart>
          </ResponsiveContainer>
        </DashboardCard>

        <DashboardCard title="Click-Through Rate Trend">
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="ctr" stroke="hsl(210 90% 50%)" strokeWidth={2} name="CTR (%)" />
            </LineChart>
          </ResponsiveContainer>
        </DashboardCard>
      </div>

      {/* Campaign Performance Breakdown */}
      <DashboardCard title="Campaign Performance Breakdown">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 text-sm font-medium text-gray-600">Campaign</th>
                <th className="text-left py-3 text-sm font-medium text-gray-600">Impressions</th>
                <th className="text-left py-3 text-sm font-medium text-gray-600">Clicks</th>
                <th className="text-left py-3 text-sm font-medium text-gray-600">CTR</th>
                <th className="text-left py-3 text-sm font-medium text-gray-600">Conversions</th>
                <th className="text-left py-3 text-sm font-medium text-gray-600">CPA</th>
                <th className="text-left py-3 text-sm font-medium text-gray-600">ROAS</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100">
                <td className="py-3 text-sm text-gray-900">Holiday Sale Campaign</td>
                <td className="py-3 text-sm text-gray-900">45,200</td>
                <td className="py-3 text-sm text-gray-900">1,200</td>
                <td className="py-3 text-sm text-gray-900">2.65%</td>
                <td className="py-3 text-sm text-gray-900">45</td>
                <td className="py-3 text-sm text-gray-900">$18.89</td>
                <td className="py-3 text-sm text-gray-900">3.2x</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="py-3 text-sm text-gray-900">Product Launch Ad</td>
                <td className="py-3 text-sm text-gray-900">32,100</td>
                <td className="py-3 text-sm text-gray-900">980</td>
                <td className="py-3 text-sm text-gray-900">3.05%</td>
                <td className="py-3 text-sm text-gray-900">23</td>
                <td className="py-3 text-sm text-gray-900">$28.26</td>
                <td className="py-3 text-sm text-gray-900">2.8x</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="py-3 text-sm text-gray-900">Retargeting Campaign</td>
                <td className="py-3 text-sm text-gray-900">18,900</td>
                <td className="py-3 text-sm text-gray-900">340</td>
                <td className="py-3 text-sm text-gray-900">1.8%</td>
                <td className="py-3 text-sm text-gray-900">12</td>
                <td className="py-3 text-sm text-gray-900">$33.33</td>
                <td className="py-3 text-sm text-gray-900">2.1x</td>
              </tr>
            </tbody>
          </table>
        </div>
      </DashboardCard>

      {/* AI Insights Section */}
      <div className="flex items-center justify-between">
        <h2 className="text-heading font-semibold text-gray-900">AI-Powered Insights</h2>
        <Button onClick={handleGenerateInsights} disabled={isLoading}>
          {isLoading ? (
            <>Generating Insights...</>
          ) : (
            <>
              <Brain className="h-4 w-4 mr-2" />
              Generate AI Insights
            </>
          )}
        </Button>
      </div>

      {insights && <AIResultsDisplay data={insights} variant="insights" />}

      {/* Attribution Analysis */}
      <DashboardCard title="Attribution Analysis" subtitle="Understand your customer journey">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-2xl font-bold text-primary">1</span>
            </div>
            <h4 className="font-medium text-gray-900 mb-1">First Touch</h4>
            <p className="text-sm text-gray-600">Social Media (45%)</p>
            <p className="text-sm text-gray-600">Search (35%)</p>
            <p className="text-sm text-gray-600">Direct (20%)</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-2xl font-bold text-accent">2</span>
            </div>
            <h4 className="font-medium text-gray-900 mb-1">Mid Journey</h4>
            <p className="text-sm text-gray-600">Email (40%)</p>
            <p className="text-sm text-gray-600">Retargeting (35%)</p>
            <p className="text-sm text-gray-600">Social (25%)</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-2xl font-bold text-orange-600">3</span>
            </div>
            <h4 className="font-medium text-gray-900 mb-1">Last Touch</h4>
            <p className="text-sm text-gray-600">Search (50%)</p>
            <p className="text-sm text-gray-600">Direct (30%)</p>
            <p className="text-sm text-gray-600">Social (20%)</p>
          </div>
        </div>
      </DashboardCard>
    </div>
  )
}