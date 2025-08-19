import React, { useState } from 'react';
import { AgentCard } from '../components/AgentCard';
import { MetricChart } from '../components/MetricChart';
import { NotificationBanner } from '../components/NotificationBanner';
import { GasCostEstimator } from '../components/GasCostEstimator';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { mockAgents, mockGasData, mockUptimeData } from '../data/mockData';
import { Activity, DollarSign, Zap, TrendingUp } from 'lucide-react';

export function Dashboard() {
  const [notifications, setNotifications] = useState([
    {
      id: '1',
      variant: 'warning' as const,
      title: 'High Gas Prices Detected',
      message: 'Current gas prices are 40% above average. Consider delaying non-urgent transactions.'
    },
    {
      id: '2',
      variant: 'info' as const,
      title: 'Agent Performance Update',
      message: 'Trading Bot Alpha has achieved 99.5% uptime this week.'
    }
  ]);

  const [paid, setPaid] = useState(false);
  const { createSession } = usePaymentContext();

  const handlePremiumAccess = async () => {
    try {
      await createSession('$29');
      setPaid(true);
    } catch (error) {
      console.error('Payment failed:', error);
    }
  };

  const dismissNotification = (id: string) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  const stats = [
    {
      name: 'Active Agents',
      value: '3',
      icon: Activity,
      change: '+2 this week',
      changeType: 'positive'
    },
    {
      name: 'Total Gas Saved',
      value: '$1,247',
      icon: DollarSign,
      change: '+$312 this week',
      changeType: 'positive'
    },
    {
      name: 'Average Uptime',
      value: '99.2%',
      icon: Zap,
      change: '+0.5% from last week',
      changeType: 'positive'
    },
    {
      name: 'Transactions',
      value: '1,543',
      icon: TrendingUp,
      change: '+89 this week',
      changeType: 'positive'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Notifications */}
      <div className="space-y-4">
        {notifications.map((notification) => (
          <NotificationBanner
            key={notification.id}
            variant={notification.variant}
            title={notification.title}
            message={notification.message}
            onDismiss={() => dismissNotification(notification.id)}
          />
        ))}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.name} className="bg-surface rounded-lg p-6 shadow-card">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <Icon className="h-8 w-8 text-accent" />
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-text-secondary truncate">
                      {stat.name}
                    </dt>
                    <dd className="text-lg font-medium text-text-primary">
                      {stat.value}
                    </dd>
                  </dl>
                </div>
              </div>
              <div className="mt-4">
                <div className="flex items-center text-sm">
                  <span className="text-green-400">{stat.change}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Premium Features Paywall */}
      {!paid && (
        <div className="bg-gradient-to-r from-accent/10 to-primary/10 border border-accent/20 rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-text-primary">Unlock Premium Analytics</h3>
              <p className="text-text-secondary mt-1">
                Get advanced gas optimization insights, predictive analytics, and detailed performance reports.
              </p>
            </div>
            <button
              onClick={handlePremiumAccess}
              className="bg-accent hover:bg-accent/90 text-white font-semibold py-2 px-6 rounded-md transition-colors duration-150"
            >
              Upgrade for $29/mo
            </button>
          </div>
        </div>
      )}

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <MetricChart
          data={mockGasData}
          variant="line"
          title="Gas Price Trends (24h)"
          dataKey="gasPrice"
          color="#10b981"
        />
        <MetricChart
          data={mockUptimeData}
          variant="area"
          title="Agent Uptime (7 days)"
          dataKey="uptime"
          color="#3b82f6"
        />
      </div>

      {/* Gas Cost Estimator and Predictions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GasCostEstimator variant="inputBased" />
        {paid && <GasCostEstimator variant="predictive" />}
      </div>

      {/* Active Agents */}
      <div>
        <h2 className="text-heading text-text-primary mb-6">Active Agents</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockAgents.map((agent) => (
            <AgentCard
              key={agent.agentId}
              agent={agent}
              variant={agent.status === 'active' ? 'active' : agent.status === 'inactive' ? 'inactive' : 'problematic'}
            />
          ))}
        </div>
      </div>
    </div>
  );
}