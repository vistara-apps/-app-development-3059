import React from 'react';
import { Bot, AlertCircle, CheckCircle, Clock } from 'lucide-react';
import { Agent } from '../types';

interface AgentCardProps {
  agent: Agent;
  variant?: 'active' | 'inactive' | 'problematic';
}

export function AgentCard({ agent, variant = 'active' }: AgentCardProps) {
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

  return (
    <div className={`bg-surface rounded-lg p-6 border-l-4 ${getBorderColor()} shadow-card animate-fade-in`}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center">
          <Bot className="h-6 w-6 text-accent mr-2" />
          <h3 className="text-lg font-semibold text-text-primary">{agent.name}</h3>
        </div>
        <div className="flex items-center">
          {getStatusIcon()}
          <span className="ml-2 text-sm text-text-secondary">{getStatusText()}</span>
        </div>
      </div>
      
      <div className="space-y-2">
        <div className="flex justify-between">
          <span className="text-text-secondary">Network:</span>
          <span className="text-text-primary">{agent.blockchainNetwork}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-text-secondary">Wallet:</span>
          <span className="text-text-primary font-mono text-sm">
            {agent.walletAddress.slice(0, 6)}...{agent.walletAddress.slice(-4)}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-text-secondary">Status:</span>
          <span className="text-text-primary">{agent.status}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-text-secondary">DePIN Services:</span>
          <span className="text-text-primary">{agent.associatedDePinServices.length}</span>
        </div>
      </div>
    </div>
  );
}