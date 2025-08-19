import React, { useState } from 'react';
import { DePINConnectForm } from '../components/DePINConnectForm';
import { MetricChart } from '../components/MetricChart';
import { Cloud, ExternalLink, Settings, Zap } from 'lucide-react';

export function DePINIntegration() {
  const [activeIntegrations, setActiveIntegrations] = useState([
    {
      id: 'pinata-1',
      serviceName: 'Pinata',
      agentName: 'Trading Bot Alpha',
      status: 'active',
      usage: '2.3 GB',
      cost: '$12.50',
      uptime: '99.8%'
    },
    {
      id: 'arweave-1',
      serviceName: 'Arweave',
      agentName: 'Arbitrage Hunter',
      status: 'active',
      usage: '1.1 GB',
      cost: '$8.75',
      uptime: '99.2%'
    },
    {
      id: 'filecoin-1',
      serviceName: 'Filecoin',
      agentName: 'Yield Farmer',
      status: 'inactive',
      usage: '0.5 GB',
      cost: '$3.25',
      uptime: '97.5%'
    }
  ]);

  const storageUsageData = [
    { timestamp: 'Mon', usage: 1.2, cost: 8 },
    { timestamp: 'Tue', usage: 1.8, cost: 12 },
    { timestamp: 'Wed', usage: 2.1, cost: 14 },
    { timestamp: 'Thu', usage: 1.9, cost: 13 },
    { timestamp: 'Fri', usage: 2.3, cost: 15 },
    { timestamp: 'Sat', usage: 2.0, cost: 13 },
    { timestamp: 'Sun', usage: 1.7, cost: 11 },
  ];

  const supportedServices = [
    {
      name: 'Pinata',
      description: 'Decentralized storage via IPFS',
      category: 'Storage',
      pricing: '$0.15/GB/month',
      features: ['IPFS pinning', 'Global CDN', 'Analytics dashboard']
    },
    {
      name: 'Arweave',
      description: 'Permanent data storage',
      category: 'Storage',
      pricing: 'One-time fee',
      features: ['Permanent storage', 'Decentralized', 'High durability']
    },
    {
      name: 'Filecoin',
      description: 'Decentralized storage network',
      category: 'Storage',
      pricing: '$0.02/GB/month',
      features: ['Competitive pricing', 'Global network', 'Verifiable storage']
    },
    {
      name: 'Chainlink',
      description: 'Decentralized oracle network',
      category: 'Oracles',
      pricing: 'Per request',
      features: ['Price feeds', 'VRF', 'External APIs']
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-display text-text-primary">DePIN Integration</h1>
        <div className="flex items-center text-text-secondary">
          <Cloud className="h-5 w-5 mr-2" />
          <span>Decentralized services for AI agents</span>
        </div>
      </div>

      {/* Integration Forms */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <DePINConnectForm variant="simple" />
        <DePINConnectForm variant="advanced" />
      </div>

      {/* Usage Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <MetricChart
          data={storageUsageData}
          variant="area"
          title="Storage Usage (GB/day)"
          dataKey="usage"
          color="#8b5cf6"
        />
        <MetricChart
          data={storageUsageData}
          variant="bar"
          title="Storage Costs ($/day)"
          dataKey="cost"
          color="#10b981"
        />
      </div>

      {/* Active Integrations */}
      <div>
        <h2 className="text-heading text-text-primary mb-6">Active Integrations</h2>
        <div className="bg-surface rounded-lg shadow-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-700">
              <thead className="bg-bg">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                    Service
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                    Agent
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                    Usage
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                    Monthly Cost
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                    Uptime
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-surface divide-y divide-gray-700">
                {activeIntegrations.map((integration) => (
                  <tr key={integration.id}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <Cloud className="h-5 w-5 text-accent mr-2" />
                        <span className="text-text-primary font-medium">{integration.serviceName}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-text-primary">
                      {integration.agentName}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        integration.status === 'active' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        {integration.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-text-primary">
                      {integration.usage}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-text-primary">
                      {integration.cost}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-text-primary">
                      {integration.uptime}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-text-secondary">
                      <div className="flex space-x-2">
                        <button className="hover:text-accent transition-colors duration-150">
                          <Settings className="h-4 w-4" />
                        </button>
                        <button className="hover:text-accent transition-colors duration-150">
                          <ExternalLink className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Supported Services */}
      <div>
        <h2 className="text-heading text-text-primary mb-6">Supported DePIN Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {supportedServices.map((service, index) => (
            <div key={index} className="bg-surface rounded-lg p-6 shadow-card">
              <div className="flex items-center mb-4">
                <Zap className="h-6 w-6 text-accent mr-2" />
                <h3 className="text-lg font-semibold text-text-primary">{service.name}</h3>
              </div>
              <p className="text-text-secondary text-sm mb-3">{service.description}</p>
              <div className="space-y-2 mb-4">
                <div className="flex justify-between">
                  <span className="text-text-secondary text-sm">Category:</span>
                  <span className="text-text-primary text-sm">{service.category}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary text-sm">Pricing:</span>
                  <span className="text-text-primary text-sm">{service.pricing}</span>
                </div>
              </div>
              <div className="mb-4">
                <h4 className="text-text-primary text-sm font-medium mb-2">Features:</h4>
                <ul className="text-text-secondary text-xs space-y-1">
                  {service.features.map((feature, idx) => (
                    <li key={idx}>• {feature}</li>
                  ))}
                </ul>
              </div>
              <button className="w-full bg-accent/10 hover:bg-accent/20 text-accent font-medium py-2 px-4 rounded-md transition-colors duration-150">
                Learn More
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}