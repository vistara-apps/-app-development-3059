import React from 'react';

interface LoadingSkeletonProps {
  variant?: 'card' | 'text' | 'chart' | 'table' | 'avatar';
  width?: string | number;
  height?: string | number;
  className?: string;
  count?: number;
}

export function LoadingSkeleton({
  variant = 'text',
  width,
  height,
  className = '',
  count = 1
}: LoadingSkeletonProps) {
  const getSkeletonStyle = () => {
    const style: React.CSSProperties = {};
    
    if (width) {
      style.width = typeof width === 'number' ? `${width}px` : width;
    }
    
    if (height) {
      style.height = typeof height === 'number' ? `${height}px` : height;
    }
    
    return style;
  };

  const getSkeletonClass = () => {
    let baseClass = 'skeleton ';
    
    switch (variant) {
      case 'card':
        baseClass += 'w-full h-32';
        break;
      case 'text':
        baseClass += 'h-4 w-full';
        break;
      case 'chart':
        baseClass += 'w-full h-64';
        break;
      case 'table':
        baseClass += 'w-full h-8';
        break;
      case 'avatar':
        baseClass += 'w-10 h-10 rounded-full';
        break;
      default:
        baseClass += 'h-4 w-full';
    }
    
    return `${baseClass} ${className}`;
  };

  return (
    <>
      {Array.from({ length: count }).map((_, index) => (
        <div 
          key={index} 
          className={getSkeletonClass()}
          style={getSkeletonStyle()}
        />
      ))}
    </>
  );
}

export function CardSkeleton() {
  return (
    <div className="card animate-fade-in">
      <div className="flex items-center mb-4">
        <LoadingSkeleton variant="avatar" className="mr-2" />
        <LoadingSkeleton width="40%" height={24} />
      </div>
      <div className="space-y-3">
        <LoadingSkeleton />
        <LoadingSkeleton />
        <LoadingSkeleton />
        <LoadingSkeleton width="60%" />
      </div>
    </div>
  );
}

export function ChartSkeleton() {
  return (
    <div className="card animate-fade-in">
      <div className="flex items-center mb-4">
        <LoadingSkeleton width="30%" height={24} />
      </div>
      <LoadingSkeleton variant="chart" />
    </div>
  );
}

export function TableRowSkeleton({ columns = 4 }: { columns?: number }) {
  return (
    <tr>
      {Array.from({ length: columns }).map((_, index) => (
        <td key={index} className="px-6 py-4 whitespace-nowrap">
          <LoadingSkeleton />
        </td>
      ))}
    </tr>
  );
}

export function TableSkeleton({ rows = 5, columns = 4 }: { rows?: number; columns?: number }) {
  return (
    <div className="card animate-fade-in overflow-hidden">
      <div className="mb-4">
        <LoadingSkeleton width="30%" height={24} />
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-700">
          <thead className="bg-bg">
            <tr>
              {Array.from({ length: columns }).map((_, index) => (
                <th key={index} className="px-6 py-3 text-left">
                  <LoadingSkeleton width="80%" height={16} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-surface divide-y divide-gray-700">
            {Array.from({ length: rows }).map((_, index) => (
              <TableRowSkeleton key={index} columns={columns} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

