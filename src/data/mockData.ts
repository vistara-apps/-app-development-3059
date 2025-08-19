import { Agent, Transaction, PerformanceMetric } from '../types';

export const mockAgents: Agent[] = [
  {
    agentId: 'agent-001',
    name: 'Trading Bot Alpha',
    blockchainNetwork: 'Base',
    walletAddress: '0x742d35Cc6635C0532925a3b8D7389b7036e9f5d6',
    creationTimestamp: '2024-01-15T10:30:00Z',
    lastSeenTimestamp: '2024-01-20T15:45:00Z',
    status: 'active',
    associatedDePinServices: ['pinata', 'chainlink']
  },
  {
    agentId: 'agent-002',
    name: 'Arbitrage Hunter',
    blockchainNetwork: 'Arbitrum',
    walletAddress: '0x8ba1f109551bD432803012645Hac136c22C72A58',
    creationTimestamp: '2024-01-10T08:20:00Z',
    lastSeenTimestamp: '2024-01-20T14:30:00Z',
    status: 'active',
    associatedDePinServices: ['arweave']
  },
  {
    agentId: 'agent-003',
    name: 'Yield Farmer',
    blockchainNetwork: 'Optimism',
    walletAddress: '0x1234567890123456789012345678901234567890',
    creationTimestamp: '2024-01-12T12:00:00Z',
    lastSeenTimestamp: '2024-01-19T09:15:00Z',
    status: 'inactive',
    associatedDePinServices: ['filecoin', 'pinata']
  }
];

export const mockTransactions: Transaction[] = [
  {
    transactionId: 'tx-001',
    agentId: 'agent-001',
    hash: '0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890',
    fromAddress: '0x742d35Cc6635C0532925a3b8D7389b7036e9f5d6',
    toAddress: '0x8ba1f109551bD432803012645Hac136c22C72A58',
    gasUsed: 21000,
    gasPrice: 20,
    fee: 0.00042,
    timestamp: '2024-01-20T15:30:00Z',
    status: 'confirmed',
    network: 'Base'
  },
  {
    transactionId: 'tx-002',
    agentId: 'agent-002',
    hash: '0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef',
    fromAddress: '0x8ba1f109551bD432803012645Hac136c22C72A58',
    toAddress: '0x742d35Cc6635C0532925a3b8D7389b7036e9f5d6',
    gasUsed: 45000,
    gasPrice: 25,
    fee: 0.001125,
    timestamp: '2024-01-20T14:15:00Z',
    status: 'confirmed',
    network: 'Arbitrum'
  },
  {
    transactionId: 'tx-003',
    agentId: 'agent-001',
    hash: '0xfedcba0987654321fedcba0987654321fedcba0987654321fedcba0987654321',
    fromAddress: '0x742d35Cc6635C0532925a3b8D7389b7036e9f5d6',
    toAddress: '0x1234567890123456789012345678901234567890',
    gasUsed: 65000,
    gasPrice: 30,
    fee: 0.00195,
    timestamp: '2024-01-20T13:45:00Z',
    status: 'pending',
    network: 'Base'
  }
];

export const mockMetrics: PerformanceMetric[] = [
  {
    metricId: 'metric-001',
    agentId: 'agent-001',
    timestamp: '2024-01-20T15:00:00Z',
    metricType: 'uptime',
    value: 99.5,
    unit: 'percent'
  },
  {
    metricId: 'metric-002',
    agentId: 'agent-001',
    timestamp: '2024-01-20T15:00:00Z',
    metricType: 'latency',
    value: 150,
    unit: 'ms'
  },
  {
    metricId: 'metric-003',
    agentId: 'agent-002',
    timestamp: '2024-01-20T15:00:00Z',
    metricType: 'uptime',
    value: 98.2,
    unit: 'percent'
  }
];

export const mockGasData = [
  { timestamp: '00:00', gasPrice: 15, optimal: true },
  { timestamp: '04:00', gasPrice: 12, optimal: true },
  { timestamp: '08:00', gasPrice: 25, optimal: false },
  { timestamp: '12:00', gasPrice: 35, optimal: false },
  { timestamp: '16:00', gasPrice: 28, optimal: false },
  { timestamp: '20:00', gasPrice: 18, optimal: true },
];

export const mockUptimeData = [
  { timestamp: 'Mon', uptime: 99.2 },
  { timestamp: 'Tue', uptime: 98.8 },
  { timestamp: 'Wed', uptime: 99.9 },
  { timestamp: 'Thu', uptime: 97.5 },
  { timestamp: 'Fri', uptime: 99.1 },
  { timestamp: 'Sat', uptime: 99.6 },
  { timestamp: 'Sun', uptime: 98.9 },
];