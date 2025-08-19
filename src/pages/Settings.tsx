import React, { useState } from 'react';
import { NotificationBanner } from '../components/NotificationBanner';
import { Bell, Key, Globe, Shield, DollarSign, Save } from 'lucide-react';

export function Settings() {
  const [settings, setSettings] = useState({
    notifications: {
      gasAlerts: true,
      uptimeAlerts: true,
      costThreshold: 50,
      email: true,
      sms: false
    },
    api: {
      alchemyKey: '',
      quicknodeKey: '',
      etherscanKey: '',
      payout: ''
    },
    preferences: {
      currency: 'USD',
      timezone: 'UTC',
      gasUnit: 'gwei',
      refreshInterval: 30
    },
    security: {
      twoFactor: false,
      apiAccess: true,
      sessionTimeout: 60
    }
  });

  const [showSuccessMessage, setShowSuccessMessage] = useState(false);

  const handleSave = () => {
    // Simulate saving settings
    setShowSuccessMessage(true);
    setTimeout(() => setShowSuccessMessage(false), 3000);
  };

  const updateSettings = (section: string, key: string, value: any) => {
    setSettings(prev => ({
      ...prev,
      [section]: {
        ...prev[section as keyof typeof prev],
        [key]: value
      }
    }));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-display text-text-primary">Settings</h1>
        <button
          onClick={handleSave}
          className="bg-accent hover:bg-accent/90 text-white font-semibold py-2 px-4 rounded-md flex items-center transition-colors duration-150"
        >
          <Save className="h-4 w-4 mr-2" />
          Save Changes
        </button>
      </div>

      {/* Success Message */}
      {showSuccessMessage && (
        <NotificationBanner
          variant="info"
          title="Settings Saved"
          message="Your settings have been successfully updated."
          onDismiss={() => setShowSuccessMessage(false)}
        />
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Notifications */}
        <div className="bg-surface rounded-lg p-6 shadow-card">
          <div className="flex items-center mb-6">
            <Bell className="h-6 w-6 text-accent mr-2" />
            <h2 className="text-heading text-text-primary">Notifications</h2>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-text-primary">Gas Price Alerts</label>
              <input
                type="checkbox"
                checked={settings.notifications.gasAlerts}
                onChange={(e) => updateSettings('notifications', 'gasAlerts', e.target.checked)}
                className="rounded"
              />
            </div>
            
            <div className="flex items-center justify-between">
              <label className="text-text-primary">Uptime Alerts</label>
              <input
                type="checkbox"
                checked={settings.notifications.uptimeAlerts}
                onChange={(e) => updateSettings('notifications', 'uptimeAlerts', e.target.checked)}
                className="rounded"
              />
            </div>
            
            <div>
              <label className="block text-text-primary text-sm mb-2">
                Cost Threshold Alert ($)
              </label>
              <input
                type="number"
                value={settings.notifications.costThreshold}
                onChange={(e) => updateSettings('notifications', 'costThreshold', parseInt(e.target.value))}
                className="w-full p-3 bg-bg border border-gray-600 rounded-md text-text-primary focus:border-accent focus:outline-none"
              />
            </div>
            
            <div className="flex items-center justify-between">
              <label className="text-text-primary">Email Notifications</label>
              <input
                type="checkbox"
                checked={settings.notifications.email}
                onChange={(e) => updateSettings('notifications', 'email', e.target.checked)}
                className="rounded"
              />
            </div>
            
            <div className="flex items-center justify-between">
              <label className="text-text-primary">SMS Notifications</label>
              <input
                type="checkbox"
                checked={settings.notifications.sms}
                onChange={(e) => updateSettings('notifications', 'sms', e.target.checked)}
                className="rounded"
              />
            </div>
          </div>
        </div>

        {/* API Configuration */}
        <div className="bg-surface rounded-lg p-6 shadow-card">
          <div className="flex items-center mb-6">
            <Key className="h-6 w-6 text-accent mr-2" />
            <h2 className="text-heading text-text-primary">API Configuration</h2>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-text-primary text-sm mb-2">
                Alchemy API Key
              </label>
              <input
                type="password"
                value={settings.api.alchemyKey}
                onChange={(e) => updateSettings('api', 'alchemyKey', e.target.value)}
                className="w-full p-3 bg-bg border border-gray-600 rounded-md text-text-primary focus:border-accent focus:outline-none"
                placeholder="Enter Alchemy API key"
              />
            </div>
            
            <div>
              <label className="block text-text-primary text-sm mb-2">
                QuickNode API Key
              </label>
              <input
                type="password"
                value={settings.api.quicknodeKey}
                onChange={(e) => updateSettings('api', 'quicknodeKey', e.target.value)}
                className="w-full p-3 bg-bg border border-gray-600 rounded-md text-text-primary focus:border-accent focus:outline-none"
                placeholder="Enter QuickNode API key"
              />
            </div>
            
            <div>
              <label className="block text-text-primary text-sm mb-2">
                Etherscan API Key
              </label>
              <input
                type="password"
                value={settings.api.etherscanKey}
                onChange={(e) => updateSettings('api', 'etherscanKey', e.target.value)}
                className="w-full p-3 bg-bg border border-gray-600 rounded-md text-text-primary focus:border-accent focus:outline-none"
                placeholder="Enter Etherscan API key"
              />
            </div>
          </div>
        </div>

        {/* Preferences */}
        <div className="bg-surface rounded-lg p-6 shadow-card">
          <div className="flex items-center mb-6">
            <Globe className="h-6 w-6 text-accent mr-2" />
            <h2 className="text-heading text-text-primary">Preferences</h2>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-text-primary text-sm mb-2">Currency</label>
              <select
                value={settings.preferences.currency}
                onChange={(e) => updateSettings('preferences', 'currency', e.target.value)}
                className="w-full p-3 bg-bg border border-gray-600 rounded-md text-text-primary focus:border-accent focus:outline-none"
              >
                <option value="USD">USD</option>
                <option value="EUR">EUR</option>
                <option value="GBP">GBP</option>
                <option value="ETH">ETH</option>
              </select>
            </div>
            
            <div>
              <label className="block text-text-primary text-sm mb-2">Timezone</label>
              <select
                value={settings.preferences.timezone}
                onChange={(e) => updateSettings('preferences', 'timezone', e.target.value)}
                className="w-full p-3 bg-bg border border-gray-600 rounded-md text-text-primary focus:border-accent focus:outline-none"
              >
                <option value="UTC">UTC</option>
                <option value="EST">Eastern Time</option>
                <option value="PST">Pacific Time</option>
                <option value="CET">Central European Time</option>
              </select>
            </div>
            
            <div>
              <label className="block text-text-primary text-sm mb-2">Gas Unit</label>
              <select
                value={settings.preferences.gasUnit}
                onChange={(e) => updateSettings('preferences', 'gasUnit', e.target.value)}
                className="w-full p-3 bg-bg border border-gray-600 rounded-md text-text-primary focus:border-accent focus:outline-none"
              >
                <option value="gwei">Gwei</option>
                <option value="wei">Wei</option>
                <option value="eth">ETH</option>
              </select>
            </div>
            
            <div>
              <label className="block text-text-primary text-sm mb-2">
                Data Refresh Interval (seconds)
              </label>
              <input
                type="number"
                value={settings.preferences.refreshInterval}
                onChange={(e) => updateSettings('preferences', 'refreshInterval', parseInt(e.target.value))}
                className="w-full p-3 bg-bg border border-gray-600 rounded-md text-text-primary focus:border-accent focus:outline-none"
                min="10"
                max="300"
              />
            </div>
          </div>
        </div>

        {/* Security */}
        <div className="bg-surface rounded-lg p-6 shadow-card">
          <div className="flex items-center mb-6">
            <Shield className="h-6 w-6 text-accent mr-2" />
            <h2 className="text-heading text-text-primary">Security</h2>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-text-primary">Two-Factor Authentication</label>
              <input
                type="checkbox"
                checked={settings.security.twoFactor}
                onChange={(e) => updateSettings('security', 'twoFactor', e.target.checked)}
                className="rounded"
              />
            </div>
            
            <div className="flex items-center justify-between">
              <label className="text-text-primary">API Access</label>
              <input
                type="checkbox"
                checked={settings.security.apiAccess}
                onChange={(e) => updateSettings('security', 'apiAccess', e.target.checked)}
                className="rounded"
              />
            </div>
            
            <div>
              <label className="block text-text-primary text-sm mb-2">
                Session Timeout (minutes)
              </label>
              <input
                type="number"
                value={settings.security.sessionTimeout}
                onChange={(e) => updateSettings('security', 'sessionTimeout', parseInt(e.target.value))}
                className="w-full p-3 bg-bg border border-gray-600 rounded-md text-text-primary focus:border-accent focus:outline-none"
                min="15"
                max="480"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Subscription Info */}
      <div className="bg-surface rounded-lg p-6 shadow-card">
        <div className="flex items-center mb-6">
          <DollarSign className="h-6 w-6 text-accent mr-2" />
          <h2 className="text-heading text-text-primary">Subscription</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <h3 className="text-lg font-semibold text-text-primary mb-2">Current Plan</h3>
            <p className="text-text-secondary">Premium</p>
            <p className="text-2xl font-bold text-accent">$29/mo</p>
          </div>
          
          <div className="text-center">
            <h3 className="text-lg font-semibold text-text-primary mb-2">Next Billing</h3>
            <p className="text-text-secondary">February 15, 2024</p>
          </div>
          
          <div className="text-center">
            <h3 className="text-lg font-semibold text-text-primary mb-2">Usage</h3>
            <p className="text-text-secondary">3 of 10 agents</p>
            <p className="text-text-secondary">1,543 of 5,000 transactions</p>
          </div>
        </div>
        
        <div className="mt-6 flex space-x-4">
          <button className="bg-accent hover:bg-accent/90 text-white font-semibold py-2 px-4 rounded-md transition-colors duration-150">
            Upgrade Plan
          </button>
          <button className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-md transition-colors duration-150">
            Cancel Subscription
          </button>
        </div>
      </div>
    </div>
  );
}