"use client";

import Link from "next/link";
import { useAccount } from 'wagmi';
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, ArrowRight } from "lucide-react";

interface Position {
  vaultId: string;
  vaultName: string;
  chainName: string;
  shares: string;
  value: string;
  apy: number;
}

/**
 * Positions table showing user's vault positions across chains
 */
export default function PositionsTable() {
  const { address } = useAccount();

  // Mock data - in production this would come from contract reads
  const { data: positions, isLoading } = useQuery({
    queryKey: ['positions', address],
    queryFn: async (): Promise<Position[]> => {
      if (!address) return [];
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      return [
        {
          vaultId: 'usdc-multichain',
          vaultName: 'USDC Multi-Chain Vault',
          chainName: 'Base Sepolia',
          shares: '1000.00',
          value: '1050.00',
          apy: 8.5
        },
        {
          vaultId: 'eth-multichain', 
          vaultName: 'ETH Multi-Chain Vault',
          chainName: 'Arbitrum Sepolia',
          shares: '0.5',
          value: '1200.50',
          apy: 12.3
        }
      ];
    },
    enabled: !!address,
    staleTime: 15000,
  });

  if (!address) {
    return (
      <Card className="bg-gradient-to-br from-blue-50 to-green-50 border-0 shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-gray-700">
            <TrendingUp className="w-5 h-5" />
            <span>Vault Positions</span>
          </CardTitle>
          <CardDescription>Connect wallet to view positions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <p className="text-gray-500">Please connect your wallet to see your vault positions</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-gradient-to-br from-blue-50 to-green-50 border-0 shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2 text-gray-700">
          <TrendingUp className="w-5 h-5" />
          <span>Vault Positions</span>
        </CardTitle>
        <CardDescription>Your active vault holdings across chains</CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="space-y-4">
            <div className="animate-pulse">
              <div className="h-20 bg-gray-200 rounded-lg"></div>
              <div className="h-20 bg-gray-200 rounded-lg mt-4"></div>
            </div>
          </div>
        ) : positions && positions.length > 0 ? (
          <div className="space-y-4">
            {positions.map((position, index) => (
              <div key={index} className="bg-white rounded-lg p-4 shadow-sm space-y-3">
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <h3 className="font-medium text-gray-900">{position.vaultName}</h3>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="bg-blue-100 text-blue-700">
                        {position.chainName}
                      </Badge>
                      <Badge variant="outline" className="border-green-200 text-green-700">
                        {position.apy}% APY
                      </Badge>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" asChild>
                    <Link href={`/vaults/${position.vaultId}`}>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </Button>
                </div>
                
                <div className="flex justify-between items-center">
                  <div>
                    <div className="text-lg font-medium text-gray-900">
                      {position.shares} shares
                    </div>
                    <div className="text-sm text-gray-600">
                      Value: ${position.value}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-green-600 font-medium">
                      +{position.apy}% APY
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <p className="text-gray-500 mb-4">No vault positions found</p>
            <Button asChild>
              <Link href="/vaults">
                Explore Vaults
              </Link>
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}