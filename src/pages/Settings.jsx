import React, { useState } from 'react'
import { DashboardCard } from '../components/ui/DashboardCard'
import { Button } from '../components/ui/Button'
import { TextInput } from '../components/ui/TextInput'
import { User, CreditCard, Bell, Shield, ExternalLink } from 'lucide-react'

export const Settings = () => {
  const [profile, setProfile] = useState({
    name: 'Demo User',
    email: 'demo@adspark.ai',
    company: 'AdSpark Demo',
    timezone: 'UTC-8'
  })

  const [notifications, setNotifications] = useState({
    campaignAlerts: true,
    performanceReports: true,
    budgetAlerts: true,
    weeklyInsights: false
  })

  const subscriptionPlans = [
    {
      name: 'Free',
      price: '$0',
      features: ['1 campaign', '$500 ad spend cap', 'Basic AI insights'],
      current: false
    },
    {
      name: 'Pro',
      price: '$49',
      features: ['5 campaigns', '$5K ad spend cap', 'Advanced AI insights', 'Priority support'],
      current: true
    },
    {
      name: 'Premium',
      price: '$99',
      features: ['Unlimited campaigns', '$20K ad spend cap', 'Custom AI models', '24/7 support'],
      current: false
    }
  ]

  const handleProfileUpdate = () => {
    alert('Profile updated successfully!')
  }

  const handleNotificationUpdate = () => {
    alert('Notification preferences updated!')
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-display text-gray-900">Settings</h1>
        <p className="text-gray-600 mt-2">Manage your account preferences and subscription.</p>
      </div>

      {/* Profile Settings */}
      <DashboardCard title="Profile Information" subtitle="Update your personal information">
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <TextInput
              label="Full Name"
              value={profile.name}
              onChange={(e) => setProfile(prev => ({ ...prev, name: e.target.value }))}
            />
            <TextInput
              label="Email Address"
              type="email"
              value={profile.email}
              onChange={(e) => setProfile(prev => ({ ...prev, email: e.target.value }))}
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <TextInput
              label="Company"
              value={profile.company}
              onChange={(e) => setProfile(prev => ({ ...prev, company: e.target.value }))}
            />
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Timezone
              </label>
              <select
                value={profile.timezone}
                onChange={(e) => setProfile(prev => ({ ...prev, timezone: e.target.value }))}
                className="block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              >
                <option value="UTC-8">Pacific Time (UTC-8)</option>
                <option value="UTC-5">Eastern Time (UTC-5)</option>
                <option value="UTC+0">GMT (UTC+0)</option>
                <option value="UTC+1">Central European Time (UTC+1)</option>
              </select>
            </div>
          </div>
          <div className="flex justify-end">
            <Button onClick={handleProfileUpdate}>
              Update Profile
            </Button>
          </div>
        </div>
      </DashboardCard>

      {/* Subscription */}
      <DashboardCard title="Subscription Plan" subtitle="Manage your billing and subscription">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {subscriptionPlans.map((plan, index) => (
            <div key={index} className={`border rounded-lg p-6 ${plan.current ? 'border-primary bg-primary/5' : 'border-gray-200'}`}>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900">{plan.name}</h3>
                {plan.current && (
                  <span className="bg-primary text-white text-xs px-2 py-1 rounded-full">Current</span>
                )}
              </div>
              <div className="mb-4">
                <span className="text-3xl font-bold text-gray-900">{plan.price}</span>
                <span className="text-gray-600">/month</span>
              </div>
              <ul className="space-y-2 mb-6">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="text-sm text-gray-600 flex items-center">
                    <span className="w-2 h-2 bg-accent rounded-full mr-3"></span>
                    {feature}
                  </li>
                ))}
              </ul>
              <Button
                variant={plan.current ? 'secondary' : 'primary'}
                className="w-full"
                disabled={plan.current}
              >
                {plan.current ? 'Current Plan' : 'Upgrade'}
              </Button>
            </div>
          ))}
        </div>
        <div className="mt-6 pt-6 border-t border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-gray-900">Billing Information</h4>
              <p className="text-sm text-gray-600">•••• •••• •••• 4532 - Expires 12/26</p>
            </div>
            <Button variant="outline">
              <CreditCard className="h-4 w-4 mr-2" />
              Update Payment
            </Button>
          </div>
        </div>
      </DashboardCard>

      {/* Notifications */}
      <DashboardCard title="Notification Preferences" subtitle="Choose what notifications you want to receive">
        <div className="space-y-4">
          {Object.entries(notifications).map(([key, value]) => (
            <div key={key} className="flex items-center justify-between">
              <div>
                <h4 className="font-medium text-gray-900 capitalize">
                  {key.replace(/([A-Z])/g, ' $1').trim()}
                </h4>
                <p className="text-sm text-gray-600">
                  {key === 'campaignAlerts' && 'Get notified when campaigns need attention'}
                  {key === 'performanceReports' && 'Receive daily performance summaries'}
                  {key === 'budgetAlerts' && 'Alert when budget thresholds are reached'}
                  {key === 'weeklyInsights' && 'Weekly AI insights and recommendations'}
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={value}
                  onChange={(e) => setNotifications(prev => ({ ...prev, [key]: e.target.checked }))}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>
          ))}
        </div>
        <div className="flex justify-end mt-6">
          <Button onClick={handleNotificationUpdate}>
            Save Preferences
          </Button>
        </div>
      </DashboardCard>

      {/* Integrations */}
      <DashboardCard title="Platform Integrations" subtitle="Connect your advertising accounts">
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">f</span>
              </div>
              <div>
                <h4 className="font-medium text-gray-900">Facebook Ads</h4>
                <p className="text-sm text-gray-600">Not connected</p>
              </div>
            </div>
            <Button variant="outline">
              <ExternalLink className="h-4 w-4 mr-2" />
              Connect
            </Button>
          </div>
          
          <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">G</span>
              </div>
              <div>
                <h4 className="font-medium text-gray-900">Google Ads</h4>
                <p className="text-sm text-gray-600">Not connected</p>
              </div>
            </div>
            <Button variant="outline">
              <ExternalLink className="h-4 w-4 mr-2" />
              Connect
            </Button>
          </div>
          
          <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-700 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">in</span>
              </div>
              <div>
                <h4 className="font-medium text-gray-900">LinkedIn Ads</h4>
                <p className="text-sm text-gray-600">Not connected</p>
              </div>
            </div>
            <Button variant="outline">
              <ExternalLink className="h-4 w-4 mr-2" />
              Connect
            </Button>
          </div>
        </div>
      </DashboardCard>
    </div>
  )
}