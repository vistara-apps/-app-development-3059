import React, { useState } from 'react';
import { Bot, AlertCircle, CheckCircle, Clock, ExternalLink, Settings } from 'lucide-react';
import { Agent } from '../types';
import { LoadingSkeleton } from './LoadingSkeleton';

interface AgentCardProps {
  agent: Agent;
  variant?: 'active' | 'inactive' | 'problematic';
  isLoading?: boolean;
  onViewDetails?: (agentId: string) => void;
  onConfigureAgent?: (agentId: string) => void;
}

export function AgentCard({ 
  agent, 
  variant = 'active', 
  isLoading = false,
  onViewDetails,
  onConfigureAgent
}: AgentCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const getStatusIcon = () => {
    switch (variant) {
      case 'active':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'inactive':
        return <Clock className="h-5 w-5 text-yellow-500" />;
      case 'problematic':
        return <AlertCircle className="h-5 w-5 text-red-500" />;
      default:
        return <CheckCircle className="h-5 w-5 text-green-500" />;
    }
  };

  const getStatusText = () => {
    switch (variant) {
      case 'active':
        return 'Online';
      case 'inactive':
        return 'Idle';
      case 'problematic':
        return 'Issues Detected';
      default:
        return 'Online';
    }
  };

  const getStatusBadgeClass = () => {
    switch (variant) {
      case 'active':
        return 'status-badge status-badge-success';
      case 'inactive':
        return 'status-badge status-badge-warning';
      case 'problematic':
        return 'status-badge status-badge-error';
      default:
        return 'status-badge status-badge-success';
    }
  };

  const getBorderColor = () => {
    switch (variant) {
      case 'active':
        return 'border-green-500';
      case 'inactive':
        return 'border-yellow-500';
      case 'problematic':
        return 'border-red-500';
      default:
        return 'border-green-500';
    }
  };

  if (isLoading) {
    return <CardSkeleton />;
  }

  return (
    <div 
      className={`card border-l-4 ${getBorderColor()} animate-fade-in transition-all duration-200 ${isHovered ? 'translate-y-[-2px] shadow-lg' : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="card-header justify-between">
        <div className="flex items-center">
          <Bot className="card-icon" />
          <h3 className="card-title">{agent.name}</h3>
        </div>
        <div className="flex items-center">
          {getStatusIcon()}
          <span className={`ml-2 ${getStatusBadgeClass()}`}>{getStatusText()}</span>
        </div>
      </div>
      
      <div className="space-y-2">
        <div className="data-row">
          <span className="data-label">Network:</span>
          <span className="data-value">{agent.blockchainNetwork}</span>
        </div>
        <div className="data-row">
          <span className="data-label">Wallet:</span>
          <span className="data-value font-mono text-sm">
            {agent.walletAddress.slice(0, 6)}...{agent.walletAddress.slice(-4)}
          </span>
        </div>
        <div className="data-row">
          <span className="data-label">Status:</span>
          <span className="data-value">{agent.status}</span>
        </div>
        <div className="data-row">
          <span className="data-label">DePIN Services:</span>
          <span className="data-value">{agent.associatedDePinServices.length}</span>
        </div>
      </div>

      {isHovered && (
        <div className="mt-4 pt-4 border-t border-gray-700 flex justify-between">
          {onViewDetails && (
            <button 
              onClick={() => onViewDetails(agent.agentId)}
              className="btn btn-secondary text-sm flex items-center"
            >
              <ExternalLink className="h-4 w-4 mr-1" />
              Details
            </button>
          )}
          {onConfigureAgent && (
            <button 
              onClick={() => onConfigureAgent(agent.agentId)}
              className="btn btn-secondary text-sm flex items-center"
            >
              <Settings className="h-4 w-4 mr-1" />
              Configure
            </button>
          )}
        </div>
      )}
    </div>
  );
}

function CardSkeleton() {
  return (
    <div className="card border-l-4 border-gray-600 animate-pulse">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center">
          <div className="w-6 h-6 bg-gray-700 rounded-full mr-2"></div>
          <div className="h-5 w-32 bg-gray-700 rounded"></div>
        </div>
        <div className="flex items-center">
          <div className="w-5 h-5 bg-gray-700 rounded-full"></div>
          <div className="ml-2 h-4 w-16 bg-gray-700 rounded"></div>
        </div>
      </div>
      
      <div className="space-y-3">
        <div className="flex justify-between">
          <div className="h-4 w-20 bg-gray-700 rounded"></div>
          <div className="h-4 w-24 bg-gray-700 rounded"></div>
        </div>
        <div className="flex justify-between">
          <div className="h-4 w-16 bg-gray-700 rounded"></div>
          <div className="h-4 w-28 bg-gray-700 rounded"></div>
        </div>
        <div className="flex justify-between">
          <div className="h-4 w-14 bg-gray-700 rounded"></div>
          <div className="h-4 w-20 bg-gray-700 rounded"></div>
        </div>
        <div className="flex justify-between">
          <div className="h-4 w-24 bg-gray-700 rounded"></div>
          <div className="h-4 w-8 bg-gray-700 rounded"></div>
        </div>
      </div>
    </div>
  );
}
