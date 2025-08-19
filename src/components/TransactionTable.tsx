import React, { useState, useEffect } from 'react';
import { ArrowUpDown, Filter, ExternalLink, Search, Download, RefreshCw, ChevronLeft, ChevronRight } from 'lucide-react';
import { Transaction } from '../types';
import { TableSkeleton } from './LoadingSkeleton';
import { EmptyState } from './EmptyState';

interface TransactionTableProps {
  transactions: Transaction[];
  variant?: 'filterable' | 'sortable';
  isLoading?: boolean;
  title?: string;
  onRefresh?: () => void;
  onViewTransaction?: (txId: string) => void;
  pageSize?: number;
}

export function TransactionTable({ 
  transactions, 
  variant = 'filterable', 
  isLoading = false,
  title = 'Recent Transactions',
  onRefresh,
  onViewTransaction,
  pageSize = 5
}: TransactionTableProps) {
  const [sortField, setSortField] = useState<keyof Transaction>('timestamp');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');
  const [filter, setFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [isExporting, setIsExporting] = useState(false);

  // Reset to first page when filter changes
  useEffect(() => {
    setCurrentPage(1);
  }, [filter]);

  const handleSort = (field: keyof Transaction) => {
    if (field === sortField) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('desc');
    }
  };

  const handleExport = () => {
    setIsExporting(true);
    
    // Simulate export delay
    setTimeout(() => {
      setIsExporting(false);
      // In a real app, this would trigger a CSV download
      console.log('Exporting transactions:', filteredTransactions);
    }, 1000);
  };

  const sortedTransactions = [...transactions].sort((a, b) => {
    const aValue = a[sortField];
    const bValue = b[sortField];
    const modifier = sortDirection === 'asc' ? 1 : -1;
    
    if (aValue < bValue) return -1 * modifier;
    if (aValue > bValue) return 1 * modifier;
    return 0;
  });

  const filteredTransactions = sortedTransactions.filter(tx => 
    tx.hash.toLowerCase().includes(filter.toLowerCase()) ||
    tx.status.toLowerCase().includes(filter.toLowerCase()) ||
    tx.network.toLowerCase().includes(filter.toLowerCase())
  );

  // Pagination
  const totalPages = Math.ceil(filteredTransactions.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const paginatedTransactions = filteredTransactions.slice(startIndex, startIndex + pageSize);

  const getSortIndicator = (field: keyof Transaction) => {
    if (field !== sortField) return null;
    
    return (
      <span className={`ml-1 text-accent ${sortDirection === 'asc' ? 'rotate-180' : ''} inline-block`}>
        ▼
      </span>
    );
  };

  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'status-badge status-badge-success';
      case 'pending':
        return 'status-badge status-badge-warning';
      case 'failed':
        return 'status-badge status-badge-error';
      default:
        return 'status-badge status-badge-info';
    }
  };

  if (isLoading) {
    return <TableSkeleton rows={5} columns={6} />;
  }

  return (
    <div className="card overflow-hidden">
      <div className="flex items-center justify-between mb-4">
        <h3 className="card-title">{title}</h3>
        <div className="flex space-x-2">
          {onRefresh && (
            <button 
              onClick={onRefresh}
              className="p-1 text-text-secondary hover:text-text-primary rounded-full hover:bg-gray-700"
              aria-label="Refresh transactions"
            >
              <RefreshCw className="h-4 w-4" />
            </button>
          )}
          <button 
            onClick={handleExport}
            disabled={isExporting || filteredTransactions.length === 0}
            className="p-1 text-text-secondary hover:text-text-primary rounded-full hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="Export transactions"
          >
            <Download className="h-4 w-4" />
          </button>
        </div>
      </div>
      
      {variant === 'filterable' && (
        <div className="mb-4">
          <div className="relative">
            <Search className="absolute left-3 top-3 h-5 w-5 text-text-secondary" />
            <input
              type="text"
              placeholder="Filter by hash, status, or network..."
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="input pl-10"
              aria-label="Filter transactions"
            />
          </div>
        </div>
      )}
      
      {filteredTransactions.length === 0 ? (
        <EmptyState 
          type="transactions" 
          message="No transactions match your filter criteria."
        />
      ) : (
        <>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-700">
              <thead className="bg-bg">
                <tr>
                  <th 
                    className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider cursor-pointer hover:text-text-primary"
                    onClick={() => handleSort('hash')}
                  >
                    <div className="flex items-center">
                      Transaction Hash
                      {getSortIndicator('hash')}
                      <ArrowUpDown className="ml-1 h-4 w-4 opacity-50" />
                    </div>
                  </th>
                  <th 
                    className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider cursor-pointer hover:text-text-primary"
                    onClick={() => handleSort('gasUsed')}
                  >
                    <div className="flex items-center">
                      Gas Used
                      {getSortIndicator('gasUsed')}
                      <ArrowUpDown className="ml-1 h-4 w-4 opacity-50" />
                    </div>
                  </th>
                  <th 
                    className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider cursor-pointer hover:text-text-primary"
                    onClick={() => handleSort('fee')}
                  >
                    <div className="flex items-center">
                      Fee (ETH)
                      {getSortIndicator('fee')}
                      <ArrowUpDown className="ml-1 h-4 w-4 opacity-50" />
                    </div>
                  </th>
                  <th 
                    className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider cursor-pointer hover:text-text-primary"
                    onClick={() => handleSort('status')}
                  >
                    <div className="flex items-center">
                      Status
                      {getSortIndicator('status')}
                      <ArrowUpDown className="ml-1 h-4 w-4 opacity-50" />
                    </div>
                  </th>
                  <th 
                    className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider cursor-pointer hover:text-text-primary"
                    onClick={() => handleSort('network')}
                  >
                    <div className="flex items-center">
                      Network
                      {getSortIndicator('network')}
                      <ArrowUpDown className="ml-1 h-4 w-4 opacity-50" />
                    </div>
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-surface divide-y divide-gray-700">
                {paginatedTransactions.map((transaction) => (
                  <tr 
                    key={transaction.transactionId} 
                    className="hover:bg-bg transition-colors duration-150"
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-mono text-text-primary">
                        {transaction.hash.slice(0, 8)}...{transaction.hash.slice(-6)}
                      </div>
                      <div className="text-xs text-text-secondary">
                        {new Date(transaction.timestamp).toLocaleString()}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-text-primary">
                      {transaction.gasUsed.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-text-primary">
                      {transaction.fee.toFixed(6)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={getStatusBadgeClass(transaction.status)}>
                        {transaction.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-text-primary">
                      {transaction.network}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-text-secondary">
                      <button 
                        className="hover:text-accent transition-colors duration-150"
                        onClick={() => onViewTransaction && onViewTransaction(transaction.transactionId)}
                        aria-label={`View transaction ${transaction.hash}`}
                      >
                        <ExternalLink className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between border-t border-gray-700 px-4 py-3 sm:px-6">
              <div className="hidden sm:flex sm:flex-1 sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm text-text-secondary">
                    Showing <span className="font-medium">{startIndex + 1}</span> to{' '}
                    <span className="font-medium">
                      {Math.min(startIndex + pageSize, filteredTransactions.length)}
                    </span>{' '}
                    of <span className="font-medium">{filteredTransactions.length}</span> results
                  </p>
                </div>
                <div>
                  <nav className="isolate inline-flex -space-x-px rounded-md shadow-sm" aria-label="Pagination">
                    <button
                      onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                      disabled={currentPage === 1}
                      className="relative inline-flex items-center rounded-l-md px-2 py-2 text-text-secondary hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    {Array.from({ length: totalPages }).map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentPage(index + 1)}
                        className={`relative inline-flex items-center px-4 py-2 text-sm ${
                          currentPage === index + 1
                            ? 'bg-accent text-white'
                            : 'text-text-secondary hover:bg-gray-700'
                        }`}
                      >
                        {index + 1}
                      </button>
                    ))}
                    <button
                      onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                      disabled={currentPage === totalPages}
                      className="relative inline-flex items-center rounded-r-md px-2 py-2 text-text-secondary hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </nav>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
