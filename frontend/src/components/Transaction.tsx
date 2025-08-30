"use client";

import { useAccount } from 'wagmi';
import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";

interface Props {
  balance?: string;
  onSuccess?: () => void;
}

export default function Transaction(props: Props) {
  const { balance, onSuccess } = props;
  const { address } = useAccount();
  const [transactionHash, setTransactionHash] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const hasBalance = balance && parseFloat(balance) > 0.000001;

  const handleTransaction = async () => {
    if (!address) return;
    
    setIsLoading(true);
    setError("");
    
    try {
      // Mock transaction - in production this would use wagmi's useSendTransaction
      await new Promise(resolve => setTimeout(resolve, 2000));
      const mockHash = "0x" + Math.random().toString(16).substr(2, 64);
      setTransactionHash(mockHash);
      onSuccess?.();
    } catch (err) {
      setError("Transaction failed");
    } finally {
      setIsLoading(false);
    }
  };

  if (!address) {
    return (
      <div className="card">
        <div className="card-body">
          <h2 className="card-title">Send a transaction</h2>
          <p>Please connect your wallet to send transactions</p>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="card-body">
        <h2 className="card-title">Send a transaction</h2>
        {hasBalance && address && (
          <>
            <p>Send 0.000001 ETH to yourself on Base Sepolia</p>
            <Button
              onClick={handleTransaction}
              disabled={isLoading}
              className="btn btn-primary"
            >
              {isLoading ? "Sending..." : "Send Transaction"}
            </Button>
            
            {transactionHash && (
              <div className="mt-4 p-4 bg-green-50 rounded-lg">
                <p className="text-green-800 font-medium">Transaction sent!</p>
                <p className="text-sm text-green-600">Hash: {transactionHash}</p>
              </div>
            )}
            
            {error && (
              <div className="mt-4 p-4 bg-red-50 rounded-lg">
                <p className="text-red-800">{error}</p>
              </div>
            )}
          </>
        )}
        
        {!hasBalance && (
          <div className="mt-4 p-4 bg-yellow-50 rounded-lg">
            <p className="text-yellow-800">
              Insufficient balance. Get testnet ETH from the faucet.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
