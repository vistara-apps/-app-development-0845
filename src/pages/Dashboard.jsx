import React from 'react'
import { DashboardCard } from '../components/ui/DashboardCard'
import { Button } from '../components/ui/Button'
import { Plus, TrendingUp, Target, DollarSign, Eye } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export const Dashboard = () => {
  const navigate = useNavigate()

  const stats = [
    { label: 'Active Campaigns', value: '12', change: '+2 this week', icon: Target, color: 'text-primary' },
    { label: 'Total Ad Spend', value: '$8,450', change: '+15% vs last month', icon: DollarSign, color: 'text-accent' },
    { label: 'Avg. CTR', value: '2.4%', change: '+0.3% this week', icon: Eye, color: 'text-orange-500' },
    { label: 'Total Conversions', value: '156', change: '+23% vs last month', icon: TrendingUp, color: 'text-green-500' },
  ]

  const recentCampaigns = [
    { name: 'Holiday Sale Campaign', status: 'Active', spend: '$1,200', ctr: '3.2%', conversions: 45 },
    { name: 'Product Launch Ad', status: 'Active', spend: '$850', ctr: '2.1%', conversions: 23 },
    { name: 'Retargeting Campaign', status: 'Paused', spend: '$400', ctr: '1.8%', conversions: 12 },
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-display text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-2">Welcome back! Here's your campaign overview.</p>
        </div>
        <Button onClick={() => navigate('/campaigns/new')}>
          <Plus className="h-4 w-4 mr-2" />
          New Campaign
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <DashboardCard key={index} variant="compact">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                <p className="text-xs text-green-600 mt-1">{stat.change}</p>
              </div>
              <stat.icon className={`h-8 w-8 ${stat.color}`} />
            </div>
          </DashboardCard>
        ))}
      </div>

      {/* Recent Campaigns */}
      <DashboardCard title="Recent Campaigns" subtitle="Your latest campaign performance">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 text-sm font-medium text-gray-600">Campaign</th>
                <th className="text-left py-3 text-sm font-medium text-gray-600">Status</th>
                <th className="text-left py-3 text-sm font-medium text-gray-600">Spend</th>
                <th className="text-left py-3 text-sm font-medium text-gray-600">CTR</th>
                <th className="text-left py-3 text-sm font-medium text-gray-600">Conversions</th>
              </tr>
            </thead>
            <tbody>
              {recentCampaigns.map((campaign, index) => (
                <tr key={index} className="border-b border-gray-100">
                  <td className="py-3 text-sm text-gray-900">{campaign.name}</td>
                  <td className="py-3">
                    <span className={`inline-flex px-2 py-1 text-xs rounded-full ${
                      campaign.status === 'Active' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {campaign.status}
                    </span>
                  </td>
                  <td className="py-3 text-sm text-gray-900">{campaign.spend}</td>
                  <td className="py-3 text-sm text-gray-900">{campaign.ctr}</td>
                  <td className="py-3 text-sm text-gray-900">{campaign.conversions}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-4">
          <Button variant="outline" onClick={() => navigate('/campaigns')}>
            View All Campaigns
          </Button>
        </div>
      </DashboardCard>

      {/* AI Insights */}
      <DashboardCard title="AI Insights" subtitle="Smart recommendations for your campaigns">
        <div className="space-y-4">
          <div className="flex items-start space-x-3">
            <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
            <div>
              <p className="text-sm font-medium text-gray-900">Budget Optimization Opportunity</p>
              <p className="text-sm text-gray-600">Consider reallocating 20% of budget from Campaign A to Campaign B for better ROI.</p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <div className="w-2 h-2 bg-accent rounded-full mt-2"></div>
            <div>
              <p className="text-sm font-medium text-gray-900">Audience Expansion</p>
              <p className="text-sm text-gray-600">Your top-performing ad creative could work well with "Marketing Professionals 25-35" audience.</p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <div className="w-2 h-2 bg-orange-500 rounded-full mt-2"></div>
            <div>
              <p className="text-sm font-medium text-gray-900">Creative Refresh</p>
              <p className="text-sm text-gray-600">Campaign "Product Launch" shows declining CTR. Consider testing new creative variations.</p>
            </div>
          </div>
        </div>
      </DashboardCard>
    </div>
  )
}