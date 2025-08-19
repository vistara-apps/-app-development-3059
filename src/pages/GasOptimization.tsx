import React from 'react';
import { GasCostEstimator } from '../components/GasCostEstimator';
import { MetricChart } from '../components/MetricChart';
import { NotificationBanner } from '../components/NotificationBanner';
import { mockGasData } from '../data/mockData';
import { Fuel, TrendingDown, Clock, Lightbulb } from 'lucide-react';

export function GasOptimization() {
  const gasOptimizationTips = [
    {
      title: 'Optimal Transaction Timing',
      description: 'Schedule transactions during low-traffic hours (typically 2-6 AM UTC) to save up to 60% on gas fees.',
      savings: '$312',
      icon: Clock
    },
    {
      title: 'Batch Operations',
      description: 'Combine multiple operations into single transactions to reduce per-operation gas costs.',
      savings: '$156',
      icon: TrendingDown
    },
    {
      title: 'Layer 2 Migration',
      description: 'Consider moving operations to Layer 2 solutions like Arbitrum or Optimism for 90% gas savings.',
      savings: '$892',
      icon: Lightbulb
    }
  ];

  const monthlyGasData = [
    { timestamp: 'Week 1', gasSpent: 2.4, optimized: 1.8 },
    { timestamp: 'Week 2', gasSpent: 3.1, optimized: 2.2 },
    { timestamp: 'Week 3', gasSpent: 2.8, optimized: 2.0 },
    { timestamp: 'Week 4', gasSpent: 3.5, optimized: 2.5 },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-display text-text-primary">Gas Optimization</h1>
        <div className="flex items-center text-text-secondary">
          <Fuel className="h-5 w-5 mr-2" />
          <span>Real-time gas tracking</span>
        </div>
      </div>

      {/* Current Gas Alert */}
      <NotificationBanner
        variant="warning"
        title="High Gas Period Active"
        message="Current gas prices are 45% above average. Consider delaying non-urgent transactions for 2-3 hours."
      />

      {/* Gas Cost Tools */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GasCostEstimator variant="inputBased" />
        <GasCostEstimator variant="predictive" />
      </div>

      {/* Gas Trends */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <MetricChart
          data={mockGasData}
          variant="line"
          title="24-Hour Gas Price Trends"
          dataKey="gasPrice"
          color="#f59e0b"
        />
        <MetricChart
          data={monthlyGasData}
          variant="area"
          title="Monthly Gas Spending vs Optimized"
          dataKey="gasSpent"
          color="#ef4444"
        />
      </div>

      {/* Optimization Recommendations */}
      <div>
        <h2 className="text-heading text-text-primary mb-6">Optimization Recommendations</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {gasOptimizationTips.map((tip, index) => {
            const Icon = tip.icon;
            return (
              <div key={index} className="bg-surface rounded-lg p-6 shadow-card">
                <div className="flex items-center mb-4">
                  <Icon className="h-6 w-6 text-accent mr-2" />
                  <h3 className="text-lg font-semibold text-text-primary">{tip.title}</h3>
                </div>
                <p className="text-text-secondary mb-4">{tip.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-text-secondary">Potential Savings:</span>
                  <span className="text-green-400 font-semibold">{tip.savings}/month</span>
                </div>
                <button className="w-full mt-4 bg-accent/10 hover:bg-accent/20 text-accent font-medium py-2 px-4 rounded-md transition-colors duration-150">
                  Apply Optimization
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Gas Price History */}
      <div className="bg-surface rounded-lg p-6 shadow-card">
        <h3 className="text-lg font-semibold text-text-primary mb-4">Gas Price History</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-700">
            <thead>
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                  Time
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                  Gas Price (gwei)
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                  Recommendation
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
              {mockGasData.map((data, index) => (
                <tr key={index}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-text-primary">
                    {data.timestamp}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-text-primary">
                    {data.gasPrice}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      data.optimal 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {data.optimal ? 'Optimal' : 'High'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-text-secondary">
                    {data.optimal ? 'Good time to transact' : 'Wait for lower prices'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}