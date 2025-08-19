import React, { useState } from 'react';
import { 
  LineChart, Line, BarChart, Bar, AreaChart, Area, 
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  Legend, ReferenceLine 
} from 'recharts';
import { TrendingUp, TrendingDown, Maximize2, RefreshCw, X } from 'lucide-react';
import { ChartSkeleton } from './LoadingSkeleton';

interface MetricChartProps {
  data: any[];
  variant?: 'line' | 'bar' | 'area';
  title: string;
  dataKey: string;
  color?: string;
  secondaryDataKey?: string;
  secondaryColor?: string;
  isLoading?: boolean;
  showLegend?: boolean;
  yAxisLabel?: string;
  xAxisLabel?: string;
  referenceValue?: number;
  referenceLabel?: string;
  timeRanges?: string[];
  onTimeRangeChange?: (range: string) => void;
  emptyStateMessage?: string;
}

export function MetricChart({ 
  data, 
  variant = 'line', 
  title, 
  dataKey, 
  color = '#10b981',
  secondaryDataKey,
  secondaryColor = '#3b82f6',
  isLoading = false,
  showLegend = false,
  yAxisLabel,
  xAxisLabel,
  referenceValue,
  referenceLabel,
  timeRanges,
  onTimeRangeChange,
  emptyStateMessage = 'No data available for this chart'
}: MetricChartProps) {
  const [selectedTimeRange, setSelectedTimeRange] = useState(timeRanges ? timeRanges[0] : '');
  const [isFullscreen, setIsFullscreen] = useState(false);

  const handleTimeRangeChange = (range: string) => {
    setSelectedTimeRange(range);
    if (onTimeRangeChange) {
      onTimeRangeChange(range);
    }
  };

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  const getValueTrend = () => {
    if (data.length < 2) return null;
    
    const firstValue = data[0][dataKey];
    const lastValue = data[data.length - 1][dataKey];
    
    if (lastValue > firstValue) {
      return <TrendingUp className="h-4 w-4 text-green-500 ml-2" />;
    } else if (lastValue < firstValue) {
      return <TrendingDown className="h-4 w-4 text-red-500 ml-2" />;
    }
    return null;
  };

  const renderChart = () => {
    if (isLoading) {
      return <ChartSkeleton />;
    }

    if (!data || data.length === 0) {
      return (
        <div className="flex items-center justify-center h-full">
          <p className="text-text-secondary">{emptyStateMessage}</p>
        </div>
      );
    }

    const commonProps = {
      data,
      margin: { top: 20, right: 30, left: 20, bottom: 20 }
    };

    const tooltipStyle = { 
      backgroundColor: '#1F2937', 
      border: 'none', 
      borderRadius: '8px',
      color: '#F3F4F6',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'
    };

    switch (variant) {
      case 'bar':
        return (
          <BarChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.5} />
            <XAxis 
              dataKey="timestamp" 
              stroke="#9CA3AF" 
              tick={{ fontSize: 12 }}
              label={xAxisLabel ? { value: xAxisLabel, position: 'insideBottom', offset: -10, fill: '#9CA3AF' } : undefined}
            />
            <YAxis 
              stroke="#9CA3AF" 
              tick={{ fontSize: 12 }}
              label={yAxisLabel ? { value: yAxisLabel, angle: -90, position: 'insideLeft', fill: '#9CA3AF' } : undefined}
            />
            <Tooltip 
              contentStyle={tooltipStyle}
              formatter={(value: any) => [`${value}`, dataKey]}
            />
            {showLegend && <Legend />}
            {referenceValue && (
              <ReferenceLine 
                y={referenceValue} 
                stroke="#FF8C00" 
                strokeDasharray="3 3" 
                label={{ value: referenceLabel, fill: '#FF8C00', position: 'right' }} 
              />
            )}
            <Bar dataKey={dataKey} name={dataKey} fill={color} radius={[4, 4, 0, 0]} />
            {secondaryDataKey && (
              <Bar dataKey={secondaryDataKey} name={secondaryDataKey} fill={secondaryColor} radius={[4, 4, 0, 0]} />
            )}
          </BarChart>
        );
      case 'area':
        return (
          <AreaChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.5} />
            <XAxis 
              dataKey="timestamp" 
              stroke="#9CA3AF" 
              tick={{ fontSize: 12 }}
              label={xAxisLabel ? { value: xAxisLabel, position: 'insideBottom', offset: -10, fill: '#9CA3AF' } : undefined}
            />
            <YAxis 
              stroke="#9CA3AF" 
              tick={{ fontSize: 12 }}
              label={yAxisLabel ? { value: yAxisLabel, angle: -90, position: 'insideLeft', fill: '#9CA3AF' } : undefined}
            />
            <Tooltip contentStyle={tooltipStyle} />
            {showLegend && <Legend />}
            {referenceValue && (
              <ReferenceLine 
                y={referenceValue} 
                stroke="#FF8C00" 
                strokeDasharray="3 3" 
                label={{ value: referenceLabel, fill: '#FF8C00', position: 'right' }} 
              />
            )}
            <Area 
              type="monotone" 
              dataKey={dataKey} 
              name={dataKey}
              stroke={color} 
              fill={color} 
              fillOpacity={0.3} 
              activeDot={{ r: 6 }}
            />
            {secondaryDataKey && (
              <Area 
                type="monotone" 
                dataKey={secondaryDataKey} 
                name={secondaryDataKey}
                stroke={secondaryColor} 
                fill={secondaryColor} 
                fillOpacity={0.3} 
                activeDot={{ r: 6 }}
              />
            )}
          </AreaChart>
        );
      default:
        return (
          <LineChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.5} />
            <XAxis 
              dataKey="timestamp" 
              stroke="#9CA3AF" 
              tick={{ fontSize: 12 }}
              label={xAxisLabel ? { value: xAxisLabel, position: 'insideBottom', offset: -10, fill: '#9CA3AF' } : undefined}
            />
            <YAxis 
              stroke="#9CA3AF" 
              tick={{ fontSize: 12 }}
              label={yAxisLabel ? { value: yAxisLabel, angle: -90, position: 'insideLeft', fill: '#9CA3AF' } : undefined}
            />
            <Tooltip contentStyle={tooltipStyle} />
            {showLegend && <Legend />}
            {referenceValue && (
              <ReferenceLine 
                y={referenceValue} 
                stroke="#FF8C00" 
                strokeDasharray="3 3" 
                label={{ value: referenceLabel, fill: '#FF8C00', position: 'right' }} 
              />
            )}
            <Line 
              type="monotone" 
              dataKey={dataKey} 
              name={dataKey}
              stroke={color} 
              strokeWidth={2} 
              dot={{ r: 4 }}
              activeDot={{ r: 6 }}
            />
            {secondaryDataKey && (
              <Line 
                type="monotone" 
                dataKey={secondaryDataKey} 
                name={secondaryDataKey}
                stroke={secondaryColor} 
                strokeWidth={2} 
                dot={{ r: 4 }}
                activeDot={{ r: 6 }}
              />
            )}
          </LineChart>
        );
    }
  };

  const chartContainerClass = isFullscreen 
    ? "fixed inset-0 z-50 bg-bg bg-opacity-95 flex items-center justify-center p-8" 
    : "h-64";

  return (
    <div className={`card ${isFullscreen ? 'fixed inset-0 z-50 rounded-none' : ''}`}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center">
          <h3 className="card-title">{title}</h3>
          {!isLoading && data && data.length > 0 && getValueTrend()}
        </div>
        <div className="flex space-x-2">
          {timeRanges && timeRanges.length > 0 && (
            <div className="flex text-xs space-x-1">
              {timeRanges.map(range => (
                <button
                  key={range}
                  onClick={() => handleTimeRangeChange(range)}
                  className={`px-2 py-1 rounded ${
                    selectedTimeRange === range 
                      ? 'bg-accent text-white' 
                      : 'bg-bg text-text-secondary hover:bg-gray-700'
                  }`}
                >
                  {range}
                </button>
              ))}
            </div>
          )}
          <button 
            onClick={toggleFullscreen}
            className="p-1 text-text-secondary hover:text-text-primary rounded-full hover:bg-gray-700"
            aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
          >
            <Maximize2 className="h-4 w-4" />
          </button>
          {onTimeRangeChange && (
            <button 
              onClick={() => onTimeRangeChange(selectedTimeRange)}
              className="p-1 text-text-secondary hover:text-text-primary rounded-full hover:bg-gray-700"
              aria-label="Refresh data"
            >
              <RefreshCw className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
      <div className={chartContainerClass}>
        <ResponsiveContainer width="100%" height="100%">
          {renderChart()}
        </ResponsiveContainer>
      </div>
      {isFullscreen && (
        <button
          onClick={toggleFullscreen}
          className="absolute top-4 right-4 p-2 bg-surface rounded-full text-text-secondary hover:text-text-primary"
          aria-label="Close fullscreen"
        >
          <X className="h-6 w-6" />
        </button>
      )}
    </div>
  );
}
