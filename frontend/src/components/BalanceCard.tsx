"use client";

import { useAccount } from 'wagmi';
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { DollarSign, TrendingUp, Wallet, ArrowUpRight } from "lucide-react";

interface BalanceCardProps {
  onDepositClick: () => void;
}

/**
 * Balance card component showing user's portfolio overview
 */
export default function BalanceCard({ onDepositClick }: BalanceCardProps) {
  const { address } = useAccount();

  // Mock data - in production this would come from API
  const { data: balanceData } = useQuery({
    queryKey: ['balance', address],
    queryFn: async () => {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      return {
        totalBalance: 12500.50,
        usdcBalance: 8500.25,
        zetaBalance: 4000.25,
        dailyChange: 2.5,
        weeklyChange: 8.3
      };
    },
    enabled: !!address,
  });

  if (!address) {
    return (
      <Card className="bg-gradient-to-br from-blue-50 to-green-50 border-0 shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-gray-700">
            <Wallet className="w-5 h-5" />
            <span>Portfolio Overview</span>
          </CardTitle>
          <CardDescription>Connect your wallet to view your balance</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <p className="text-gray-500">Please connect your wallet to see your portfolio</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-gradient-to-br from-blue-50 to-green-50 border-0 shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2 text-gray-700">
          <Wallet className="w-5 h-5" />
          <span>Portfolio Overview</span>
        </CardTitle>
        <CardDescription>Your cross-chain assets and performance</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Total Balance */}
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Balance</p>
              <p className="text-2xl font-bold text-gray-900">
                ${balanceData?.totalBalance?.toLocaleString() || '0.00'}
              </p>
            </div>
            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-green-500 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>

        {/* Asset Breakdown */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="flex items-center space-x-2 mb-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
              <span className="text-sm font-medium text-gray-700">USDC</span>
            </div>
            <p className="text-lg font-semibold text-gray-900">
              ${balanceData?.usdcBalance?.toLocaleString() || '0.00'}
            </p>
          </div>
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <div className="flex items-center space-x-2 mb-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="text-sm font-medium text-gray-700">ZETA</span>
            </div>
            <p className="text-lg font-semibold text-gray-900">
              ${balanceData?.zetaBalance?.toLocaleString() || '0.00'}
            </p>
          </div>
        </div>

        {/* Performance */}
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-gray-700">Performance</span>
            <TrendingUp className="w-4 h-4 text-green-500" />
          </div>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-gray-600">24h Change</p>
              <p className="text-green-600 font-semibold">+{balanceData?.dailyChange || 0}%</p>
            </div>
            <div>
              <p className="text-gray-600">7d Change</p>
              <p className="text-green-600 font-semibold">+{balanceData?.weeklyChange || 0}%</p>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex space-x-3">
          <Button
            onClick={onDepositClick}
            className="flex-1 bg-gradient-to-r from-blue-600 to-green-500 hover:from-blue-700 hover:to-green-600 text-white font-semibold"
          >
            <ArrowUpRight className="w-4 h-4 mr-2" />
            Deposit
          </Button>
          <Button variant="outline" className="flex-1 border-blue-200 text-blue-700 hover:bg-blue-50">
            Withdraw
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}