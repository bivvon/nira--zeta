export interface ZetaChainConfig {
  niraVault: string;
  gateway: string;
  usdcToken: string;
}

export interface ConnectedChainConfig {
  chainId: number;
  name: string;
  rpcUrl: string;
  explorerUrl: string;
  usdcAddress: string;
}

export const CONTRACTS = {
  // ZetaChain Mainnet
  zetaMainnet: {
    niraVault: "0x0000000000000000000000000000000000000000", // Replace with deployed address
    gateway: "0x0000000000000000000000000000000000000000", // Replace with actual gateway
    usdcToken: "0x0000000000000000000000000000000000000000", // Replace with actual USDC
  } as ZetaChainConfig,

  // ZetaChain Testnet
  zetaTestnet: {
    niraVault: "0x0000000000000000000000000000000000000000", // Replace with deployed address
    gateway: "0x0000000000000000000000000000000000000000", // Replace with actual gateway
    usdcToken: "0x0000000000000000000000000000000000000000", // Replace with actual USDC
  } as ZetaChainConfig,

  // Connected chains that can interact with ZetaChain
  connectedChains: {
    ethereum: {
      chainId: 1,
      name: "Ethereum",
      rpcUrl: "https://ethereum.rpc.thirdweb.com",
      explorerUrl: "https://etherscan.io",
      usdcAddress: "0xA0b86a33E6441b8c4C8C8C8C8C8C8C8C8C8C8C8C8", // USDC on Ethereum
    },
    polygon: {
      chainId: 137,
      name: "Polygon",
      rpcUrl: "https://polygon.rpc.thirdweb.com",
      explorerUrl: "https://polygonscan.com",
      usdcAddress: "0x2791Bca1f2de4661ED88A30C99A7a9449Aa84174", // USDC on Polygon
    },
    bsc: {
      chainId: 56,
      name: "BNB Smart Chain",
      rpcUrl: "https://bsc.rpc.thirdweb.com",
      explorerUrl: "https://bscscan.com",
      usdcAddress: "0x8AC76a51cc950d9822D68b83fE1Ad97B32Cd580d", // USDC on BSC
    },
    arbitrum: {
      chainId: 42161,
      name: "Arbitrum One",
      rpcUrl: "https://arbitrum.rpc.thirdweb.com",
      explorerUrl: "https://arbiscan.io",
      usdcAddress: "0xFF970A61A04b1cA14834A43f5dE4533eBDDB5CC8", // USDC on Arbitrum
    },
    optimism: {
      chainId: 10,
      name: "Optimism",
      rpcUrl: "https://optimism.rpc.thirdweb.com",
      explorerUrl: "https://optimistic.etherscan.io",
      usdcAddress: "0x7F5c764cBc14f9669B88837ca1490cCa17c31607", // USDC on Optimism
    },
  } as Record<string, ConnectedChainConfig>,
} as const;

export type ContractAddress = `0x${string}`;

// Helper function to get ZetaChain contracts
export const getZetaChainContracts = (isTestnet: boolean = false): ZetaChainConfig => {
  return isTestnet ? CONTRACTS.zetaTestnet : CONTRACTS.zetaMainnet;
};

// Helper function to get connected chain config
export const getConnectedChainConfig = (chainId: number): ConnectedChainConfig | null => {
  const chain = Object.values(CONTRACTS.connectedChains).find(chain => chain.chainId === chainId);
  return chain || null;
};

// Validation function to check if contract addresses are valid
export const validateContractAddress = (address: string): boolean => {
  return /^0x[a-fA-F0-9]{40}$/.test(address);
};

// Function to validate all contract configurations
export const validateContractConfig = (): { valid: boolean; errors: string[] } => {
  const errors: string[] = [];
  
  // Validate ZetaChain contracts
  Object.entries(CONTRACTS).forEach(([network, config]) => {
    if (network === 'connectedChains') return;
    
    Object.entries(config).forEach(([key, address]) => {
      if (typeof address === 'string' && !validateContractAddress(address)) {
        errors.push(`Invalid ZetaChain contract address for ${network}.${key}: ${address}`);
      }
    });
  });
  
  // Validate connected chain USDC addresses
  Object.entries(CONTRACTS.connectedChains).forEach(([chain, config]) => {
    if (!validateContractAddress(config.usdcAddress)) {
      errors.push(`Invalid USDC address for ${chain}: ${config.usdcAddress}`);
    }
  });
  
  return {
    valid: errors.length === 0,
    errors
  };
};

// Get current network configuration
export const getCurrentNetworkConfig = (): ZetaChainConfig => {
  const isTestnet = process.env.NEXT_PUBLIC_NETWORK === 'testnet';
  return getZetaChainContracts(isTestnet);
};