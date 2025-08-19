export interface Agent {
  agentId: string;
  name: string;
  blockchainNetwork: string;
  walletAddress: string;
  creationTimestamp: string;
  lastSeenTimestamp: string;
  status: 'active' | 'inactive' | 'error';
  associatedDePinServices: string[];
}

export interface Transaction {
  transactionId: string;
  agentId: string;
  hash: string;
  fromAddress: string;
  toAddress: string;
  gasUsed: number;
  gasPrice: number;
  fee: number;
  timestamp: string;
  status: 'confirmed' | 'pending' | 'failed';
  network: string;
}

export interface PerformanceMetric {
  metricId: string;
  agentId: string;
  timestamp: string;
  metricType: 'uptime' | 'latency' | 'error_rate' | 'gas_usage';
  value: number;
  unit: string;
}

export interface DePINIntegration {
  integrationId: string;
  agentId: string;
  serviceName: string;
  configuration: string;
  status: 'active' | 'inactive' | 'error';
}