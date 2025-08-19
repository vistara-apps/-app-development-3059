import React, { useState } from 'react';
import { Cloud, Key, Settings } from 'lucide-react';

interface DePINConnectFormProps {
  variant?: 'simple' | 'advanced';
}

export function DePINConnectForm({ variant = 'simple' }: DePINConnectFormProps) {
  const [selectedService, setSelectedService] = useState('');
  const [apiKey, setApiKey] = useState('');
  const [configuration, setConfiguration] = useState('');

  const services = [
    { id: 'pinata', name: 'Pinata (IPFS)', icon: '📁' },
    { id: 'arweave', name: 'Arweave', icon: '🗃️' },
    { id: 'filecoin', name: 'Filecoin', icon: '💾' },
    { id: 'chainlink', name: 'Chainlink', icon: '🔗' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Connecting to', selectedService, 'with API key:', apiKey);
  };

  if (variant === 'advanced') {
    return (
      <div className="bg-surface rounded-lg p-6 shadow-card">
        <div className="flex items-center mb-6">
          <Settings className="h-6 w-6 text-accent mr-2" />
          <h3 className="text-lg font-semibold text-text-primary">Advanced DePIN Configuration</h3>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-text-secondary text-sm mb-2">Service Provider</label>
            <select
              value={selectedService}
              onChange={(e) => setSelectedService(e.target.value)}
              className="w-full p-3 bg-bg border border-gray-600 rounded-md text-text-primary focus:border-accent focus:outline-none"
            >
              <option value="">Select a service...</option>
              {services.map((service) => (
                <option key={service.id} value={service.id}>
                  {service.icon} {service.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-text-secondary text-sm mb-2">API Key</label>
            <div className="relative">
              <Key className="absolute left-3 top-3 h-5 w-5 text-text-secondary" />
              <input
                type="password"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                className="w-full pl-10 pr-3 py-3 bg-bg border border-gray-600 rounded-md text-text-primary focus:border-accent focus:outline-none"
                placeholder="Enter your API key"
              />
            </div>
          </div>

          <div>
            <label className="block text-text-secondary text-sm mb-2">Configuration (JSON)</label>
            <textarea
              value={configuration}
              onChange={(e) => setConfiguration(e.target.value)}
              rows={4}
              className="w-full p-3 bg-bg border border-gray-600 rounded-md text-text-primary focus:border-accent focus:outline-none"
              placeholder='{"pinataOptions": {"cidVersion": 1}}'
            />
          </div>

          <div className="flex items-center space-x-4">
            <input type="checkbox" id="monitor" className="rounded" />
            <label htmlFor="monitor" className="text-text-secondary">
              Enable cost monitoring for this integration
            </label>
          </div>

          <div className="flex items-center space-x-4">
            <input type="checkbox" id="optimize" className="rounded" />
            <label htmlFor="optimize" className="text-text-secondary">
              Auto-optimize gas usage for DePIN operations
            </label>
          </div>

          <button
            type="submit"
            className="w-full bg-accent hover:bg-accent/90 text-white font-semibold py-3 px-4 rounded-md transition-colors duration-150"
          >
            Connect Service
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="bg-surface rounded-lg p-6 shadow-card">
      <div className="flex items-center mb-6">
        <Cloud className="h-6 w-6 text-accent mr-2" />
        <h3 className="text-lg font-semibold text-text-primary">Connect DePIN Service</h3>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-text-secondary text-sm mb-2">Service Provider</label>
          <select
            value={selectedService}
            onChange={(e) => setSelectedService(e.target.value)}
            className="w-full p-3 bg-bg border border-gray-600 rounded-md text-text-primary focus:border-accent focus:outline-none"
          >
            <option value="">Select a service...</option>
            {services.map((service) => (
              <option key={service.id} value={service.id}>
                {service.icon} {service.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-text-secondary text-sm mb-2">API Key</label>
          <input
            type="password"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            className="w-full p-3 bg-bg border border-gray-600 rounded-md text-text-primary focus:border-accent focus:outline-none"
            placeholder="Enter your API key"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-accent hover:bg-accent/90 text-white font-semibold py-3 px-4 rounded-md transition-colors duration-150"
        >
          Connect Service
        </button>
      </form>
    </div>
  );
}