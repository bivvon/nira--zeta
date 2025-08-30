"use client";

import { useAccount, useConnect, useDisconnect } from 'wagmi';
import { useState } from 'react';

import Loading from "@/components/Loading";
import SignedInScreen from "@/components/SignedInScreen";
import SignInScreen from "@/components/SignInScreen";

/**
 * A component that displays the client app using Wagmi instead of Coinbase CDP
 */
export default function ClientApp() {
  const { address, isConnected, isConnecting } = useAccount();
  const { connect, connectors } = useConnect();
  const { disconnect } = useDisconnect();
  const [isLoading, setIsLoading] = useState(false);

  const handleConnect = async (connector: any) => {
    setIsLoading(true);
    try {
      await connect({ connector });
    } catch (error) {
      console.error('Connection error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Show loading while connecting
  if (isConnecting || isLoading) {
    return <Loading />;
  }

  return (
    <div className="app flex-col-container flex-grow">
      {!isConnected ? (
        <SignInScreen onConnect={handleConnect} connectors={connectors} />
      ) : (
        <SignedInScreen address={address} onDisconnect={() => disconnect()} />
      )}
    </div>
  );
}
