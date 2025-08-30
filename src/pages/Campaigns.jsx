import React, { useState } from 'react'
import { DashboardCard } from '../components/ui/DashboardCard'
import { Button } from '../components/ui/Button'
import { Plus, Play, Pause, MoreHorizontal, TrendingUp, TrendingDown } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export const Campaigns = () => {
  const navigate = useNavigate()
  
  const [campaigns] = useState([
    {
      id: 1,
      name: 'Holiday Sale Campaign',
      platform: 'Facebook',
      status: 'Active',
      budget: 1200,
      spend: 850,
      impressions: 45200,
      clicks: 1200,
      conversions: 45,
      ctr: 2.65,
      cpa: 18.89,
      roas: 3.2,
      trend: 'up'
    },
    {
      id: 2,
      name: 'Product Launch Ad',
      platform: 'Google',
      status: 'Active',
      budget: 800,
      spend: 650,
      impressions: 32100,
      clicks: 980,
      conversions: 23,
      ctr: 3.05,
      cpa: 28.26,
      roas: 2.8,
      trend: 'up'
    },
    {
      id: 3,
      name: 'Retargeting Campaign',
      platform: 'Facebook',
      status: 'Paused',
      budget: 500,
      spend: 400,
      impressions: 18900,
      clicks: 340,
      conversions: 12,
      ctr: 1.8,
      cpa: 33.33,
      roas: 2.1,
      trend: 'down'
    },
    {
      id: 4,
      name: 'Brand Awareness Push',
      platform: 'LinkedIn',
      status: 'Active',
      budget: 600,
      spend: 420,
      impressions: 12500,
      clicks: 250,
      conversions: 8,
      ctr: 2.0,
      cpa: 52.5,
      roas: 1.9,
      trend: 'up'
    }
  ])

  const getStatusColor = (status) => {
    switch (status) {
      case 'Active': return 'bg-green-100 text-green-800'
      case 'Paused': return 'bg-yellow-100 text-yellow-800'
      case 'Completed': return 'bg-blue-100 text-blue-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const formatCurrency = (amount) => `$${amount.toLocaleString()}`
  const formatPercentage = (value) => `${value}%`

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-display text-gray-900">Campaigns</h1>
          <p className="text-gray-600 mt-2">Manage and monitor your ad campaigns across platforms.</p>
        </div>
        <Button onClick={() => navigate('/campaigns/new')}>
          <Plus className="h-4 w-4 mr-2" />
          New Campaign
        </Button>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <DashboardCard variant="compact">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Active</p>
              <p className="text-2xl font-bold text-gray-900">3</p>
            </div>
            <Play className="h-6 w-6 text-green-500" />
          </div>
        </DashboardCard>
        
        <DashboardCard variant="compact">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Spend</p>
              <p className="text-2xl font-bold text-gray-900">$2,320</p>
            </div>
            <TrendingUp className="h-6 w-6 text-primary" />
          </div>
        </DashboardCard>
        
        <DashboardCard variant="compact">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Avg. ROAS</p>
              <p className="text-2xl font-bold text-gray-900">2.7x</p>
            </div>
            <TrendingUp className="h-6 w-6 text-accent" />
          </div>
        </DashboardCard>
        
        <DashboardCard variant="compact">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Conversions</p>
              <p className="text-2xl font-bold text-gray-900">88</p>
            </div>
            <TrendingUp className="h-6 w-6 text-orange-500" />
          </div>
        </DashboardCard>
      </div>

      {/* Campaigns Table */}
      <DashboardCard title="All Campaigns">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 text-sm font-medium text-gray-600">Campaign</th>
                <th className="text-left py-3 text-sm font-medium text-gray-600">Status</th>
                <th className="text-left py-3 text-sm font-medium text-gray-600">Budget</th>
                <th className="text-left py-3 text-sm font-medium text-gray-600">Spend</th>
                <th className="text-left py-3 text-sm font-medium text-gray-600">CTR</th>
                <th className="text-left py-3 text-sm font-medium text-gray-600">CPA</th>
                <th className="text-left py-3 text-sm font-medium text-gray-600">ROAS</th>
                <th className="text-left py-3 text-sm font-medium text-gray-600">Trend</th>
                <th className="text-left py-3 text-sm font-medium text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {campaigns.map((campaign) => (
                <tr key={campaign.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-4">
                    <div>
                      <p className="text-sm font-medium text-gray-900">{campaign.name}</p>
                      <p className="text-xs text-gray-500">{campaign.platform}</p>
                    </div>
                  </td>
                  <td className="py-4">
                    <span className={`inline-flex px-2 py-1 text-xs rounded-full ${getStatusColor(campaign.status)}`}>
                      {campaign.status}
                    </span>
                  </td>
                  <td className="py-4 text-sm text-gray-900">{formatCurrency(campaign.budget)}</td>
                  <td className="py-4 text-sm text-gray-900">{formatCurrency(campaign.spend)}</td>
                  <td className="py-4 text-sm text-gray-900">{formatPercentage(campaign.ctr)}</td>
                  <td className="py-4 text-sm text-gray-900">{formatCurrency(campaign.cpa)}</td>
                  <td className="py-4 text-sm text-gray-900">{campaign.roas}x</td>
                  <td className="py-4">
                    {campaign.trend === 'up' ? (
                      <TrendingUp className="h-4 w-4 text-green-500" />
                    ) : (
                      <TrendingDown className="h-4 w-4 text-red-500" />
                    )}
                  </td>
                  <td className="py-4">
                    <div className="flex items-center space-x-2">
                      <Button size="sm" variant="outline">
                        {campaign.status === 'Active' ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                      </Button>
                      <Button size="sm" variant="outline">
                        <MoreHorizontal className="h-3 w-3" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DashboardCard>
    </div>
  )
}