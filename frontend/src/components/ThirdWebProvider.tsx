"use client";

import { ThirdwebProvider } from "@thirdweb-dev/react";
import { Ethereum, Arbitrum, Polygon, Base } from "@thirdweb-dev/chains";

// ZetaChain Mainnet configuration
const ZetaChain = {
  chainId: 7000,
  rpc: ["https://rpc.mainnet.zetachain.com"],
  nativeCurrency: { 
    name: "ZETA", 
    symbol: "ZETA", 
    decimals: 18 
  },
  chainName: "ZetaChain Mainnet",
  blockExplorers: [
    {
      name: "ZetaScan",
      url: "https://explorer.mainnet.zetachain.com",
    },
  ],
  testnet: false,
};

/**
 * ThirdWeb Provider with ZetaChain and cross-chain configuration
 * 
 * Includes all supported chains for Nira Vault cross-chain lending:
 * - Ethereum Mainnet
 * - Arbitrum One
 * - Polygon
 * - Base
 * - ZetaChain Mainnet
 */
export default function ThirdWebProvider({ children }: { children: React.ReactNode }) {
  return (
    <ThirdwebProvider
      activeChain={Ethereum}
      supportedChains={[Ethereum, Arbitrum, Polygon, Base, ZetaChain]}
      clientId={process.env.NEXT_PUBLIC_THIRDWEB_CLIENT_ID}
    >
      {children}
    </ThirdwebProvider>
  );
}
