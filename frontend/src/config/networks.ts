export const NETWORKS = {
  zetaMainnet: { 
    chainId: 7000, 
    name: "ZetaChain Mainnet", 
    rpcUrl: "https://rpc.mainnet.zetachain.com",
    explorerUrl: "https://explorer.mainnet.zetachain.com",
    gatewayAddress: "0x0000000000000000000000000000000000000000", // Replace with actual gateway
    usdcAddress: "0x0000000000000000000000000000000000000000" // Replace with actual USDC
  },
  zetaTestnet: { 
    chainId: 7001, 
    name: "ZetaChain Testnet", 
    rpcUrl: "https://rpc.testnet.zetachain.com",
    explorerUrl: "https://explorer.testnet.zetachain.com",
    gatewayAddress: "0x0000000000000000000000000000000000000000", // Replace with actual gateway
    usdcAddress: "0x0000000000000000000000000000000000000000" // Replace with actual USDC
  },
  // Connected chains that can interact with ZetaChain
  ethereum: { 
    chainId: 1, 
    name: "Ethereum", 
    rpcUrl: "https://ethereum.rpc.thirdweb.com",
    explorerUrl: "https://etherscan.io",
    isConnectedChain: true
  },
  polygon: { 
    chainId: 137, 
    name: "Polygon", 
    rpcUrl: "https://polygon.rpc.thirdweb.com",
    explorerUrl: "https://polygonscan.com",
    isConnectedChain: true
  },
  bsc: { 
    chainId: 56, 
    name: "BNB Smart Chain", 
    rpcUrl: "https://bsc.rpc.thirdweb.com",
    explorerUrl: "https://bscscan.com",
    isConnectedChain: true
  },
  arbitrum: { 
    chainId: 42161, 
    name: "Arbitrum One", 
    rpcUrl: "https://arbitrum.rpc.thirdweb.com",
    explorerUrl: "https://arbiscan.io",
    isConnectedChain: true
  },
  optimism: { 
    chainId: 10, 
    name: "Optimism", 
    rpcUrl: "https://optimism.rpc.thirdweb.com",
    explorerUrl: "https://optimistic.etherscan.io",
    isConnectedChain: true
  }
} as const;

export type NetworkKey = keyof typeof NETWORKS;
export type Network = typeof NETWORKS[NetworkKey];

export const getNetworkByChainId = (chainId: number): Network | undefined => {
  return Object.values(NETWORKS).find(network => network.chainId === chainId);
};

export const getNetworkKey = (chainId: number): NetworkKey | undefined => {
  const entry = Object.entries(NETWORKS).find(([, network]) => network.chainId === chainId);
  return entry?.[0] as NetworkKey;
};

// ZetaChain specific networks
export const ZETA_NETWORKS = {
  mainnet: NETWORKS.zetaMainnet,
  testnet: NETWORKS.zetaTestnet,
} as const;

// Connected chains that can interact with ZetaChain
export const CONNECTED_CHAINS = Object.values(NETWORKS).filter(network => 
  'isConnectedChain' in network && network.isConnectedChain
);

// Get ZetaChain network based on environment
export const getZetaNetwork = (): Network => {
  const isTestnet = process.env.NEXT_PUBLIC_NETWORK === 'testnet';
  return isTestnet ? NETWORKS.zetaTestnet : NETWORKS.zetaMainnet;
};