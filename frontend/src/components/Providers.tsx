"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { useState, useEffect } from "react";
import { WagmiProvider, createConfig, http } from 'wagmi';
import { sepolia } from 'wagmi/chains';
import { injected, walletConnect } from 'wagmi/connectors';
import { theme } from "@/components/theme";

interface ProvidersProps {
  children: React.ReactNode;
}

/**
 * ZetaChain-compatible Web3 configuration
 * Supports ZetaChain testnet and mainnet with wallet connections
 */
const config = createConfig({
  chains: [sepolia],
  connectors: [
    injected(),
    walletConnect({
      projectId: process.env.NEXT_PUBLIC_WALLET_CONNECT_PROJECT_ID || 'your-project-id',
    }),
  ],
  transports: {
    [sepolia.id]: http('https://rpc.sepolia.org'),
  },
});

/**
 * Providers component that wraps the application in all requisite providers
 * Includes ZetaChain configuration for cross-chain operations
 *
 * @param props - { object } - The props for the Providers component
 * @param props.children - { React.ReactNode } - The children to wrap
 * @returns The wrapped children with all necessary providers
 */
export default function Providers({ children }: ProvidersProps) {
  const [queryClient] = useState(
    () => new QueryClient({
      defaultOptions: {
        queries: {
          staleTime: 10000, // 10 seconds
          refetchOnWindowFocus: false,
        },
      },
    })
  );

  useEffect(() => {
    // Log configuration for debugging
    if (process.env.NODE_ENV === 'development') {
      console.log('Nira Vault - Local Development Mode');
      console.log('Supported Chains: Ethereum Sepolia Testnet');
      console.log('Network:', process.env.NEXT_PUBLIC_NETWORK || 'testnet');
      
      // Log wallet configuration
      console.log('Wallet Connect Project ID:', 
        process.env.NEXT_PUBLIC_WALLET_CONNECT_PROJECT_ID ? '✓ Set' : '✗ Missing'
      );
    }

    // Add global error handler for Web3 errors
    const handleWeb3Error = (error: unknown) => {
      console.error('Web3 Error:', error);
    };

    window.addEventListener('error', handleWeb3Error);
    return () => window.removeEventListener('error', handleWeb3Error);
  }, []);

  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <div className={theme}>
          {children}
          <ReactQueryDevtools initialIsOpen={false} />
        </div>
      </QueryClientProvider>
    </WagmiProvider>
  );
}
