import React, { useState } from 'react';
import { AgentCard } from '../components/AgentCard';
import { MetricChart } from '../components/MetricChart';
import { mockAgents, mockUptimeData } from '../data/mockData';
import { Plus, Search, Filter } from 'lucide-react';

export function Agents() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [networkFilter, setNetworkFilter] = useState('all');

  const filteredAgents = mockAgents.filter(agent => {
    const matchesSearch = agent.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         agent.walletAddress.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || agent.status === statusFilter;
    const matchesNetwork = networkFilter === 'all' || agent.blockchainNetwork === networkFilter;
    
    return matchesSearch && matchesStatus && matchesNetwork;
  });

  const networks = [...new Set(mockAgents.map(agent => agent.blockchainNetwork))];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-display text-text-primary">AI Agents</h1>
        <button className="bg-accent hover:bg-accent/90 text-white font-semibold py-2 px-4 rounded-md flex items-center transition-colors duration-150">
          <Plus className="h-4 w-4 mr-2" />
          Add Agent
        </button>
      </div>

      {/* Filters */}
      <div className="bg-surface rounded-lg p-6 shadow-card">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-3 h-5 w-5 text-text-secondary" />
            <input
              type="text"
              placeholder="Search agents..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-3 py-3 bg-bg border border-gray-600 rounded-md text-text-primary focus:border-accent focus:outline-none"
            />
          </div>
          
          <div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full p-3 bg-bg border border-gray-600 rounded-md text-text-primary focus:border-accent focus:outline-none"
            >
              <option value="all">All Statuses</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="error">Error</option>
            </select>
          </div>
          
          <div>
            <select
              value={networkFilter}
              onChange={(e) => setNetworkFilter(e.target.value)}
              className="w-full p-3 bg-bg border border-gray-600 rounded-md text-text-primary focus:border-accent focus:outline-none"
            >
              <option value="all">All Networks</option>
              {networks.map(network => (
                <option key={network} value={network}>{network}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Agent Overview Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <MetricChart
          data={mockUptimeData}
          variant="bar"
          title="Agent Performance Overview"
          dataKey="uptime"
          color="#10b981"
        />
        <div className="bg-surface rounded-lg p-6 shadow-card">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Quick Stats</h3>
          <div className="space-y-4">
            <div className="flex justify-between">
              <span className="text-text-secondary">Total Agents:</span>
              <span className="text-text-primary font-semibold">{mockAgents.length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-secondary">Active:</span>
              <span className="text-green-400 font-semibold">
                {mockAgents.filter(a => a.status === 'active').length}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-secondary">Inactive:</span>
              <span className="text-yellow-400 font-semibold">
                {mockAgents.filter(a => a.status === 'inactive').length}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-secondary">Average Uptime:</span>
              <span className="text-text-primary font-semibold">99.2%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Agents Grid */}
      <div>
        <h2 className="text-heading text-text-primary mb-6">
          {filteredAgents.length} Agent{filteredAgents.length !== 1 ? 's' : ''}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAgents.map((agent) => (
            <AgentCard
              key={agent.agentId}
              agent={agent}
              variant={
                agent.status === 'active' 
                  ? 'active' 
                  : agent.status === 'inactive' 
                  ? 'inactive' 
                  : 'problematic'
              }
            />
          ))}
        </div>
      </div>

      {filteredAgents.length === 0 && (
        <div className="text-center py-12">
          <Filter className="h-12 w-12 text-text-secondary mx-auto mb-4" />
          <h3 className="text-lg font-medium text-text-primary mb-2">No agents found</h3>
          <p className="text-text-secondary">
            Try adjusting your search or filter criteria.
          </p>
        </div>
      )}
    </div>
  );
}