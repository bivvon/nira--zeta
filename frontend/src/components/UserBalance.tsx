"use client";

import { useAccount } from 'wagmi';
import { useQuery } from "@tanstack/react-query";

export default function UserBalance() {
  const { address } = useAccount();

  const { data: balance, isLoading } = useQuery({
    queryKey: ['user-balance', address],
    queryFn: async () => {
      if (!address) return null;
      // Mock balance data
      return {
        usdc: 1250.50,
        eth: 0.25
      };
    },
    enabled: !!address,
  });

  if (!address) {
    return (
      <div className="text-center py-4">
        <p className="text-gray-500">Connect wallet to view balance</p>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="animate-pulse">
        <div className="h-4 bg-gray-200 rounded w-24 mb-2"></div>
        <div className="h-4 bg-gray-200 rounded w-32"></div>
      </div>
    );
  }

  return (
    <div className="text-sm">
      <div className="flex justify-between">
        <span className="text-gray-600">USDC:</span>
        <span className="font-medium">${balance?.usdc?.toFixed(2) || '0.00'}</span>
      </div>
      <div className="flex justify-between">
        <span className="text-gray-600">ETH:</span>
        <span className="font-medium">{balance?.eth?.toFixed(4) || '0.0000'}</span>
      </div>
    </div>
  );
}
