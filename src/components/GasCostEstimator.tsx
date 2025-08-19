import React, { useState, useEffect } from 'react';
import { Fuel, TrendingUp, Calculator, Clock, AlertTriangle, ArrowRight } from 'lucide-react';
import { LoadingSkeleton } from './LoadingSkeleton';

interface GasCostEstimatorProps {
  variant?: 'inputBased' | 'predictive';
  isLoading?: boolean;
  onCalculate?: (cost: number) => void;
  ethPrice?: number;
}

export function GasCostEstimator({ 
  variant = 'inputBased', 
  isLoading = false,
  onCalculate,
  ethPrice = 2000
}: GasCostEstimatorProps) {
  const [gasLimit, setGasLimit] = useState('21000');
  const [gasPrice, setGasPrice] = useState('20');
  const [estimatedCost, setEstimatedCost] = useState(0);
  const [isCalculating, setIsCalculating] = useState(false);
  const [validationErrors, setValidationErrors] = useState({
    gasLimit: '',
    gasPrice: ''
  });

  const validateInputs = () => {
    const errors = {
      gasLimit: '',
      gasPrice: ''
    };
    
    if (!gasLimit || isNaN(parseFloat(gasLimit)) || parseFloat(gasLimit) <= 0) {
      errors.gasLimit = 'Please enter a valid gas limit';
    }
    
    if (!gasPrice || isNaN(parseFloat(gasPrice)) || parseFloat(gasPrice) <= 0) {
      errors.gasPrice = 'Please enter a valid gas price';
    }
    
    setValidationErrors(errors);
    return !errors.gasLimit && !errors.gasPrice;
  };

  const calculateCost = () => {
    if (!validateInputs()) return;
    
    setIsCalculating(true);
    
    // Simulate API call delay
    setTimeout(() => {
      const cost = (parseFloat(gasLimit) * parseFloat(gasPrice)) / 1e9; // Convert to ETH
      setEstimatedCost(cost);
      setIsCalculating(false);
      
      if (onCalculate) {
        onCalculate(cost);
      }
    }, 500);
  };

  useEffect(() => {
    calculateCost();
  }, [gasLimit, gasPrice]);

  if (isLoading) {
    return (
      <div className="card animate-pulse">
        <div className="flex items-center mb-6">
          <div className="w-6 h-6 bg-gray-700 rounded-full mr-2"></div>
          <div className="h-5 w-48 bg-gray-700 rounded"></div>
        </div>
        <div className="space-y-4">
          <div>
            <div className="h-4 w-24 bg-gray-700 rounded mb-2"></div>
            <div className="h-10 w-full bg-gray-700 rounded"></div>
          </div>
          <div>
            <div className="h-4 w-32 bg-gray-700 rounded mb-2"></div>
            <div className="h-10 w-full bg-gray-700 rounded"></div>
          </div>
          <div className="h-24 w-full bg-gray-700 rounded"></div>
        </div>
      </div>
    );
  }

  if (variant === 'predictive') {
    return (
      <div className="card">
        <div className="card-header">
          <TrendingUp className="card-icon" />
          <h3 className="card-title">Gas Price Predictions</h3>
        </div>
        <div className="space-y-4">
          <div className="flex justify-between items-center p-3 bg-bg rounded-md hover:bg-gray-700 transition-colors duration-150 cursor-pointer">
            <div className="flex items-center">
              <Clock className="h-4 w-4 text-green-500 mr-2" />
              <span className="text-text-secondary">Next Hour (Optimal)</span>
            </div>
            <div className="flex items-center">
              <span className="text-green-500 font-semibold">15 gwei</span>
              <ArrowRight className="h-4 w-4 text-text-secondary ml-2 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          </div>
          <div className="flex justify-between items-center p-3 bg-bg rounded-md hover:bg-gray-700 transition-colors duration-150 cursor-pointer">
            <div className="flex items-center">
              <Clock className="h-4 w-4 text-yellow-500 mr-2" />
              <span className="text-text-secondary">Next 6 Hours</span>
            </div>
            <div className="flex items-center">
              <span className="text-yellow-500 font-semibold">22 gwei</span>
              <ArrowRight className="h-4 w-4 text-text-secondary ml-2 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          </div>
          <div className="flex justify-between items-center p-3 bg-bg rounded-md hover:bg-gray-700 transition-colors duration-150 cursor-pointer">
            <div className="flex items-center">
              <AlertTriangle className="h-4 w-4 text-red-500 mr-2" />
              <span className="text-text-secondary">Peak Time</span>
            </div>
            <div className="flex items-center">
              <span className="text-red-500 font-semibold">35 gwei</span>
              <ArrowRight className="h-4 w-4 text-text-secondary ml-2 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          </div>
        </div>
        <div className="mt-4 p-3 bg-green-500/10 border border-green-500/20 rounded-md">
          <p className="text-green-400 text-sm flex items-start">
            <span className="mr-2">💡</span>
            <span>Suggestion: Wait 2-3 hours for optimal gas prices. This could save you approximately 57% on transaction fees.</span>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="card-header">
        <Calculator className="card-icon" />
        <h3 className="card-title">Gas Cost Calculator</h3>
      </div>
      <div className="space-y-4">
        <div>
          <label htmlFor="gas-limit" className="label">Gas Limit</label>
          <input
            id="gas-limit"
            type="number"
            value={gasLimit}
            onChange={(e) => setGasLimit(e.target.value)}
            className={`input ${validationErrors.gasLimit ? 'border-red-500' : ''}`}
            placeholder="21000"
            aria-invalid={!!validationErrors.gasLimit}
            aria-describedby={validationErrors.gasLimit ? "gas-limit-error" : undefined}
          />
          {validationErrors.gasLimit && (
            <p id="gas-limit-error" className="mt-1 text-sm text-red-500">{validationErrors.gasLimit}</p>
          )}
        </div>
        <div>
          <label htmlFor="gas-price" className="label">Gas Price (gwei)</label>
          <input
            id="gas-price"
            type="number"
            value={gasPrice}
            onChange={(e) => setGasPrice(e.target.value)}
            className={`input ${validationErrors.gasPrice ? 'border-red-500' : ''}`}
            placeholder="20"
            aria-invalid={!!validationErrors.gasPrice}
            aria-describedby={validationErrors.gasPrice ? "gas-price-error" : undefined}
          />
          {validationErrors.gasPrice && (
            <p id="gas-price-error" className="mt-1 text-sm text-red-500">{validationErrors.gasPrice}</p>
          )}
        </div>
        <div className="p-4 bg-bg rounded-md border border-gray-600">
          {isCalculating ? (
            <div className="space-y-3">
              <LoadingSkeleton width="100%" height={20} />
              <LoadingSkeleton width="100%" height={20} />
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between">
                <span className="text-text-secondary">Estimated Cost:</span>
                <div className="flex items-center">
                  <Fuel className="h-4 w-4 text-accent mr-1" />
                  <span className="text-text-primary font-semibold">
                    {estimatedCost.toFixed(6)} ETH
                  </span>
                </div>
              </div>
              <div className="flex items-center justify-between mt-2">
                <span className="text-text-secondary">USD Equivalent:</span>
                <span className="text-text-primary">
                  ${(estimatedCost * ethPrice).toFixed(2)}
                </span>
              </div>
            </>
          )}
        </div>
        <button 
          onClick={calculateCost}
          className="btn btn-primary w-full"
          disabled={isCalculating}
        >
          {isCalculating ? 'Calculating...' : 'Calculate Cost'}
        </button>
      </div>
    </div>
  );
}
