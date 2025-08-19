import React, { useState, useEffect } from 'react';
import { Info, AlertTriangle, AlertCircle, X, CheckCircle } from 'lucide-react';

interface NotificationBannerProps {
  variant?: 'info' | 'warning' | 'error' | 'success';
  title: string;
  message: string;
  onDismiss?: () => void;
  autoHideDuration?: number; // in milliseconds
  showIcon?: boolean;
}

export function NotificationBanner({ 
  variant = 'info', 
  title, 
  message, 
  onDismiss, 
  autoHideDuration,
  showIcon = true
}: NotificationBannerProps) {
  const [isVisible, setIsVisible] = useState(true);
  
  useEffect(() => {
    if (autoHideDuration && onDismiss) {
      const timer = setTimeout(() => {
        setIsVisible(false);
        setTimeout(() => {
          onDismiss();
        }, 300); // Wait for fade-out animation
      }, autoHideDuration);
      
      return () => clearTimeout(timer);
    }
  }, [autoHideDuration, onDismiss]);

  const getIcon = () => {
    switch (variant) {
      case 'warning':
        return <AlertTriangle className="h-5 w-5" />;
      case 'error':
        return <AlertCircle className="h-5 w-5" />;
      case 'success':
        return <CheckCircle className="h-5 w-5" />;
      default:
        return <Info className="h-5 w-5" />;
    }
  };

  const getStyles = () => {
    switch (variant) {
      case 'warning':
        return 'bg-yellow-500/10 border-yellow-500/20 text-yellow-400';
      case 'error':
        return 'bg-red-500/10 border-red-500/20 text-red-400';
      case 'success':
        return 'bg-green-500/10 border-green-500/20 text-green-400';
      default:
        return 'bg-blue-500/10 border-blue-500/20 text-blue-400';
    }
  };

  if (!isVisible) {
    return null;
  }

  return (
    <div 
      className={`border rounded-md p-4 ${getStyles()} animate-fade-in transition-opacity duration-300 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
      role="alert"
      aria-live="assertive"
    >
      <div className="flex items-start">
        {showIcon && (
          <div className="flex-shrink-0">
            {getIcon()}
          </div>
        )}
        <div className={`${showIcon ? 'ml-3' : ''} flex-1`}>
          <h3 className="text-sm font-medium">{title}</h3>
          <p className="text-sm mt-1 opacity-90">{message}</p>
        </div>
        {onDismiss && (
          <div className="ml-auto pl-3">
            <div className="-mx-1.5 -my-1.5">
              <button
                type="button"
                onClick={() => {
                  setIsVisible(false);
                  setTimeout(() => {
                    onDismiss();
                  }, 300);
                }}
                className="inline-flex rounded-md p-1.5 hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-white"
                aria-label="Dismiss"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
