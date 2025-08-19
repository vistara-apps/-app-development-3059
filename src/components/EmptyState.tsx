import React from 'react';
import { 
  AlertCircle, 
  Search, 
  Filter, 
  Bot, 
  Fuel, 
  Network, 
  FileQuestion,
  Plus
} from 'lucide-react';

interface EmptyStateProps {
  type?: 'search' | 'filter' | 'agents' | 'transactions' | 'gas' | 'depin' | 'generic';
  title?: string;
  message?: string;
  actionLabel?: string;
  onAction?: () => void;
  icon?: React.ReactNode;
}

export function EmptyState({
  type = 'generic',
  title,
  message,
  actionLabel,
  onAction,
  icon
}: EmptyStateProps) {
  const getIcon = () => {
    if (icon) return icon;
    
    switch (type) {
      case 'search':
        return <Search className="h-12 w-12 text-text-secondary" />;
      case 'filter':
        return <Filter className="h-12 w-12 text-text-secondary" />;
      case 'agents':
        return <Bot className="h-12 w-12 text-text-secondary" />;
      case 'transactions':
        return <AlertCircle className="h-12 w-12 text-text-secondary" />;
      case 'gas':
        return <Fuel className="h-12 w-12 text-text-secondary" />;
      case 'depin':
        return <Network className="h-12 w-12 text-text-secondary" />;
      default:
        return <FileQuestion className="h-12 w-12 text-text-secondary" />;
    }
  };

  const getTitle = () => {
    if (title) return title;
    
    switch (type) {
      case 'search':
        return 'No results found';
      case 'filter':
        return 'No matching items';
      case 'agents':
        return 'No agents found';
      case 'transactions':
        return 'No transactions yet';
      case 'gas':
        return 'No gas data available';
      case 'depin':
        return 'No DePIN integrations';
      default:
        return 'No data available';
    }
  };

  const getMessage = () => {
    if (message) return message;
    
    switch (type) {
      case 'search':
        return 'Try adjusting your search terms or criteria.';
      case 'filter':
        return 'Try changing your filter settings to see more results.';
      case 'agents':
        return 'Add your first AI agent to start monitoring performance.';
      case 'transactions':
        return 'Transactions will appear here once your agents start operating.';
      case 'gas':
        return 'Gas optimization data will appear once your agents execute transactions.';
      case 'depin':
        return 'Connect your first DePIN service to enhance your AI agents.';
      default:
        return 'There is no data to display at this time.';
    }
  };

  const getActionLabel = () => {
    if (actionLabel) return actionLabel;
    
    switch (type) {
      case 'agents':
        return 'Add Agent';
      case 'depin':
        return 'Connect Service';
      default:
        return null;
    }
  };

  return (
    <div className="text-center py-12 px-4 bg-surface rounded-lg animate-fade-in">
      <div className="mx-auto mb-4">
        {getIcon()}
      </div>
      <h3 className="text-lg font-medium text-text-primary mb-2">{getTitle()}</h3>
      <p className="text-text-secondary max-w-md mx-auto mb-6">
        {getMessage()}
      </p>
      {(onAction && getActionLabel()) && (
        <button 
          onClick={onAction}
          className="btn btn-primary inline-flex items-center"
        >
          <Plus className="h-4 w-4 mr-2" />
          {getActionLabel()}
        </button>
      )}
    </div>
  );
}

