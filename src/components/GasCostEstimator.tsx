import React, { useState } from 'react';
import { Fuel, TrendingUp, Calculator } from 'lucide-react';

interface GasCostEstimatorProps {
  variant?: 'inputBased' | 'predictive';
}

export function GasCostEstimator({ variant = 'inputBased' }: GasCostEstimatorProps) {
  const [gasLimit, setGasLimit] = useState('21000');
  const [gasPrice, setGasPrice] = useState('20');
  const [estimatedCost, setEstimatedCost] = useState(0);

  const calculateCost = () => {
    const cost = (parseFloat(gasLimit) * parseFloat(gasPrice)) / 1e9; // Convert to ETH
    setEstimatedCost(cost);
  };

  React.useEffect(() => {
    calculateCost();
  }, [gasLimit, gasPrice]);

  if (variant === 'predictive') {
    return (
      <div className="bg-surface rounded-lg p-6 shadow-card">
        <div className="flex items-center mb-4">
          <TrendingUp className="h-6 w-6 text-accent mr-2" />
          <h3 className="text-lg font-semibold text-text-primary">Gas Price Predictions</h3>
        </div>
        <div className="space-y-4">
          <div className="flex justify-between items-center p-3 bg-bg rounded-md">
            <span className="text-text-secondary">Next Hour (Optimal)</span>
            <span className="text-green-500 font-semibold">15 gwei</span>
          </div>
          <div className="flex justify-between items-center p-3 bg-bg rounded-md">
            <span className="text-text-secondary">Next 6 Hours</span>
            <span className="text-yellow-500 font-semibold">22 gwei</span>
          </div>
          <div className="flex justify-between items-center p-3 bg-bg rounded-md">
            <span className="text-text-secondary">Peak Time</span>
            <span className="text-red-500 font-semibold">35 gwei</span>
          </div>
        </div>
        <div className="mt-4 p-3 bg-green-500/10 border border-green-500/20 rounded-md">
          <p className="text-green-400 text-sm">
            💡 Suggestion: Wait 2-3 hours for optimal gas prices
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-surface rounded-lg p-6 shadow-card">
      <div className="flex items-center mb-4">
        <Calculator className="h-6 w-6 text-accent mr-2" />
        <h3 className="text-lg font-semibold text-text-primary">Gas Cost Calculator</h3>
      </div>
      <div className="space-y-4">
        <div>
          <label className="block text-text-secondary text-sm mb-2">Gas Limit</label>
          <input
            type="number"
            value={gasLimit}
            onChange={(e) => setGasLimit(e.target.value)}
            className="w-full p-3 bg-bg border border-gray-600 rounded-md text-text-primary focus:border-accent focus:outline-none"
            placeholder="21000"
          />
        </div>
        <div>
          <label className="block text-text-secondary text-sm mb-2">Gas Price (gwei)</label>
          <input
            type="number"
            value={gasPrice}
            onChange={(e) => setGasPrice(e.target.value)}
            className="w-full p-3 bg-bg border border-gray-600 rounded-md text-text-primary focus:border-accent focus:outline-none"
            placeholder="20"
          />
        </div>
        <div className="p-4 bg-bg rounded-md border border-gray-600">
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
              ${(estimatedCost * 2000).toFixed(2)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}