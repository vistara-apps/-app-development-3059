import React, { useState } from 'react';
import { Cloud, Key, Settings, Info, Check, Loader2 } from 'lucide-react';
import { NotificationBanner } from './NotificationBanner';

interface DePINConnectFormProps {
  variant?: 'simple' | 'advanced';
  isLoading?: boolean;
  onConnect?: (service: string, apiKey: string, config?: string) => Promise<boolean>;
}

export function DePINConnectForm({ 
  variant = 'simple', 
  isLoading = false,
  onConnect
}: DePINConnectFormProps) {
  const [selectedService, setSelectedService] = useState('');
  const [apiKey, setApiKey] = useState('');
  const [configuration, setConfiguration] = useState('');
  const [enableMonitoring, setEnableMonitoring] = useState(true);
  const [enableOptimization, setEnableOptimization] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [notification, setNotification] = useState<{
    show: boolean;
    type: 'success' | 'error' | 'info';
    message: string;
  }>({ show: false, type: 'info', message: '' });
  const [validationErrors, setValidationErrors] = useState({
    service: '',
    apiKey: '',
    configuration: ''
  });

  const services = [
    { id: 'pinata', name: 'Pinata (IPFS)', icon: '📁' },
    { id: 'arweave', name: 'Arweave', icon: '🗃️' },
    { id: 'filecoin', name: 'Filecoin', icon: '💾' },
    { id: 'chainlink', name: 'Chainlink', icon: '🔗' },
  ];

  const validateForm = () => {
    const errors = {
      service: '',
      apiKey: '',
      configuration: ''
    };
    
    if (!selectedService) {
      errors.service = 'Please select a service';
    }
    
    if (!apiKey) {
      errors.apiKey = 'API key is required';
    }
    
    if (variant === 'advanced' && configuration) {
      try {
        JSON.parse(configuration);
      } catch (e) {
        errors.configuration = 'Invalid JSON format';
      }
    }
    
    setValidationErrors(errors);
    return !errors.service && !errors.apiKey && !errors.configuration;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsSubmitting(true);
    
    try {
      if (onConnect) {
        const success = await onConnect(selectedService, apiKey, variant === 'advanced' ? configuration : undefined);
        
        if (success) {
          setNotification({
            show: true,
            type: 'success',
            message: `Successfully connected to ${services.find(s => s.id === selectedService)?.name}`
          });
          
          // Reset form on success
          setSelectedService('');
          setApiKey('');
          setConfiguration('');
        } else {
          setNotification({
            show: true,
            type: 'error',
            message: 'Failed to connect. Please check your credentials and try again.'
          });
        }
      } else {
        // Mock successful connection
        setTimeout(() => {
          setNotification({
            show: true,
            type: 'success',
            message: `Successfully connected to ${services.find(s => s.id === selectedService)?.name}`
          });
          
          // Reset form on success
          setSelectedService('');
          setApiKey('');
          setConfiguration('');
          setIsSubmitting(false);
        }, 1000);
      }
    } catch (error) {
      setNotification({
        show: true,
        type: 'error',
        message: 'An error occurred while connecting. Please try again.'
      });
    } finally {
      if (onConnect) {
        setIsSubmitting(false);
      }
    }
  };

  if (isLoading) {
    return (
      <div className="card animate-pulse">
        <div className="flex items-center mb-6">
          <div className="w-6 h-6 bg-gray-700 rounded-full mr-2"></div>
          <div className="h-5 w-48 bg-gray-700 rounded"></div>
        </div>
        <div className="space-y-4">
          <div>
            <div className="h-4 w-32 bg-gray-700 rounded mb-2"></div>
            <div className="h-10 w-full bg-gray-700 rounded"></div>
          </div>
          <div>
            <div className="h-4 w-24 bg-gray-700 rounded mb-2"></div>
            <div className="h-10 w-full bg-gray-700 rounded"></div>
          </div>
          {variant === 'advanced' && (
            <>
              <div>
                <div className="h-4 w-40 bg-gray-700 rounded mb-2"></div>
                <div className="h-32 w-full bg-gray-700 rounded"></div>
              </div>
              <div className="flex items-center">
                <div className="h-4 w-4 bg-gray-700 rounded mr-2"></div>
                <div className="h-4 w-64 bg-gray-700 rounded"></div>
              </div>
            </>
          )}
          <div className="h-12 w-full bg-gray-700 rounded"></div>
        </div>
      </div>
    );
  }

  if (variant === 'advanced') {
    return (
      <div className="card">
        <div className="card-header">
          <Settings className="card-icon" />
          <h3 className="card-title">Advanced DePIN Configuration</h3>
        </div>
        
        {notification.show && (
          <div className="mb-4">
            <NotificationBanner
              variant={notification.type}
              title={notification.type === 'success' ? 'Connection Successful' : notification.type === 'error' ? 'Connection Failed' : 'Information'}
              message={notification.message}
              onDismiss={() => setNotification({ ...notification, show: false })}
              autoHideDuration={5000}
            />
          </div>
        )}
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="service-advanced" className="label">Service Provider</label>
            <select
              id="service-advanced"
              value={selectedService}
              onChange={(e) => setSelectedService(e.target.value)}
              className={`input ${validationErrors.service ? 'border-red-500' : ''}`}
              disabled={isSubmitting}
              aria-invalid={!!validationErrors.service}
              aria-describedby={validationErrors.service ? "service-error-advanced" : undefined}
            >
              <option value="">Select a service...</option>
              {services.map((service) => (
                <option key={service.id} value={service.id}>
                  {service.icon} {service.name}
                </option>
              ))}
            </select>
            {validationErrors.service && (
              <p id="service-error-advanced" className="mt-1 text-sm text-red-500">{validationErrors.service}</p>
            )}
          </div>

          <div>
            <label htmlFor="api-key-advanced" className="label">API Key</label>
            <div className="relative">
              <Key className="absolute left-3 top-3 h-5 w-5 text-text-secondary" />
              <input
                id="api-key-advanced"
                type="password"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                className={`input pl-10 ${validationErrors.apiKey ? 'border-red-500' : ''}`}
                placeholder="Enter your API key"
                disabled={isSubmitting}
                aria-invalid={!!validationErrors.apiKey}
                aria-describedby={validationErrors.apiKey ? "api-key-error-advanced" : undefined}
              />
            </div>
            {validationErrors.apiKey && (
              <p id="api-key-error-advanced" className="mt-1 text-sm text-red-500">{validationErrors.apiKey}</p>
            )}
          </div>

          <div>
            <label htmlFor="configuration" className="label">Configuration (JSON)</label>
            <textarea
              id="configuration"
              value={configuration}
              onChange={(e) => setConfiguration(e.target.value)}
              rows={4}
              className={`input ${validationErrors.configuration ? 'border-red-500' : ''}`}
              placeholder='{"pinataOptions": {"cidVersion": 1}}'
              disabled={isSubmitting}
              aria-invalid={!!validationErrors.configuration}
              aria-describedby={validationErrors.configuration ? "configuration-error" : undefined}
            />
            {validationErrors.configuration && (
              <p id="configuration-error" className="mt-1 text-sm text-red-500">{validationErrors.configuration}</p>
            )}
            <p className="mt-1 text-xs text-text-secondary flex items-start">
              <Info className="h-3 w-3 mr-1 mt-0.5" />
              <span>Optional: Provide service-specific configuration in JSON format</span>
            </p>
          </div>

          <div className="flex items-center space-x-4">
            <input 
              type="checkbox" 
              id="monitor-advanced" 
              checked={enableMonitoring}
              onChange={(e) => setEnableMonitoring(e.target.checked)}
              className="rounded"
              disabled={isSubmitting}
            />
            <label htmlFor="monitor-advanced" className="text-text-secondary">
              Enable cost monitoring for this integration
            </label>
          </div>

          <div className="flex items-center space-x-4">
            <input 
              type="checkbox" 
              id="optimize-advanced" 
              checked={enableOptimization}
              onChange={(e) => setEnableOptimization(e.target.checked)}
              className="rounded"
              disabled={isSubmitting}
            />
            <label htmlFor="optimize-advanced" className="text-text-secondary">
              Auto-optimize gas usage for DePIN operations
            </label>
          </div>

          <button
            type="submit"
            className="btn btn-primary w-full flex items-center justify-center"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Connecting...
              </>
            ) : (
              <>
                <Check className="h-4 w-4 mr-2" />
                Connect Service
              </>
            )}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="card-header">
        <Cloud className="card-icon" />
        <h3 className="card-title">Connect DePIN Service</h3>
      </div>
      
      {notification.show && (
        <div className="mb-4">
          <NotificationBanner
            variant={notification.type}
            title={notification.type === 'success' ? 'Connection Successful' : notification.type === 'error' ? 'Connection Failed' : 'Information'}
            message={notification.message}
            onDismiss={() => setNotification({ ...notification, show: false })}
            autoHideDuration={5000}
          />
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="service-simple" className="label">Service Provider</label>
          <select
            id="service-simple"
            value={selectedService}
            onChange={(e) => setSelectedService(e.target.value)}
            className={`input ${validationErrors.service ? 'border-red-500' : ''}`}
            disabled={isSubmitting}
            aria-invalid={!!validationErrors.service}
            aria-describedby={validationErrors.service ? "service-error-simple" : undefined}
          >
            <option value="">Select a service...</option>
            {services.map((service) => (
              <option key={service.id} value={service.id}>
                {service.icon} {service.name}
              </option>
            ))}
          </select>
          {validationErrors.service && (
            <p id="service-error-simple" className="mt-1 text-sm text-red-500">{validationErrors.service}</p>
          )}
        </div>

        <div>
          <label htmlFor="api-key-simple" className="label">API Key</label>
          <input
            id="api-key-simple"
            type="password"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            className={`input ${validationErrors.apiKey ? 'border-red-500' : ''}`}
            placeholder="Enter your API key"
            disabled={isSubmitting}
            aria-invalid={!!validationErrors.apiKey}
            aria-describedby={validationErrors.apiKey ? "api-key-error-simple" : undefined}
          />
          {validationErrors.apiKey && (
            <p id="api-key-error-simple" className="mt-1 text-sm text-red-500">{validationErrors.apiKey}</p>
          )}
        </div>

        <button
          type="submit"
          className="btn btn-primary w-full flex items-center justify-center"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              Connecting...
            </>
          ) : (
            <>
              <Check className="h-4 w-4 mr-2" />
              Connect Service
            </>
          )}
        </button>
      </form>
    </div>
  );
}
