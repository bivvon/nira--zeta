"use client";

import { useState, useCallback, useMemo } from "react";
import { useAccount } from 'wagmi';
import { useQuery } from "@tanstack/react-query";
import { parseUnits, encodeFunctionData, Hex } from "viem";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ArrowUpDown, TrendingUp, DollarSign } from "lucide-react";

interface Vault {
  id: string;
  name: string;
  baseAsset: {
    symbol: string;
    decimals: number;
  };
  apy: number;
  tvl: string;
}

interface TradingCardProps {
  vault: Vault;
}

/**
 * Trading card for vault deposits and redemptions
 */
export default function TradingCard({ vault }: TradingCardProps) {
  const { address: evmAddress } = useAccount();
  const [depositAmount, setDepositAmount] = useState("");
  const [redeemShares, setRedeemShares] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Mock vault data
  const { data: vaultData } = useQuery({
    queryKey: ['vault-data', vault.id],
    queryFn: async () => {
      await new Promise(resolve => setTimeout(resolve, 1000));
      return {
        sharePrice: 1.05,
        userShares: evmAddress ? "1000.00" : "0.00",
        userValue: evmAddress ? "1050.00" : "0.00"
      };
    },
    enabled: !!vault.id,
  });

  const handleDeposit = async () => {
    if (!evmAddress || !depositAmount) return;
    
    setIsLoading(true);
    try {
      // Mock deposit transaction
      await new Promise(resolve => setTimeout(resolve, 2000));
      alert(`Deposited ${depositAmount} ${vault.baseAsset.symbol} to ${vault.name}`);
      setDepositAmount("");
    } catch (error) {
      alert("Deposit failed");
    } finally {
      setIsLoading(false);
    }
  };

  const handleRedeem = async () => {
    if (!evmAddress || !redeemShares) return;
    
    setIsLoading(true);
    try {
      // Mock redeem transaction
      await new Promise(resolve => setTimeout(resolve, 2000));
      alert(`Redeemed ${redeemShares} shares from ${vault.name}`);
      setRedeemShares("");
    } catch (error) {
      alert("Redeem failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="bg-gradient-to-br from-blue-50 to-green-50 border-0 shadow-lg">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-xl font-bold text-gray-900">{vault.name}</CardTitle>
            <CardDescription className="text-gray-600">
              Cross-chain {vault.baseAsset.symbol} vault
            </CardDescription>
          </div>
          <Badge className="bg-green-100 text-green-700 border-green-200">
            <TrendingUp className="w-3 h-3 mr-1" />
            {vault.apy}% APY
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Vault Stats */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white rounded-lg p-3 shadow-sm">
            <div className="flex items-center space-x-2">
              <DollarSign className="w-4 h-4 text-blue-600" />
              <span className="text-sm text-gray-600">TVL</span>
            </div>
            <p className="text-lg font-semibold text-gray-900">${vault.tvl}</p>
          </div>
          <div className="bg-white rounded-lg p-3 shadow-sm">
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-4 h-4 text-green-600" />
              <span className="text-sm text-gray-600">Share Price</span>
            </div>
            <p className="text-lg font-semibold text-gray-900">${vaultData?.sharePrice || '1.00'}</p>
          </div>
        </div>

        {/* User Position */}
        {evmAddress && (
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h3 className="font-medium text-gray-900 mb-2">Your Position</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-600">Shares:</span>
                <p className="font-semibold text-gray-900">{vaultData?.userShares || '0.00'}</p>
              </div>
              <div>
                <span className="text-gray-600">Value:</span>
                <p className="font-semibold text-gray-900">${vaultData?.userValue || '0.00'}</p>
              </div>
            </div>
          </div>
        )}

        {/* Deposit Section */}
        <div className="space-y-3">
          <h3 className="font-medium text-gray-900">Deposit {vault.baseAsset.symbol}</h3>
          <div className="flex space-x-2">
            <Input
              type="number"
              placeholder="Amount"
              value={depositAmount}
              onChange={(e) => setDepositAmount(e.target.value)}
              className="flex-1"
            />
            <Button
              onClick={handleDeposit}
              disabled={!evmAddress || !depositAmount || isLoading}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              {isLoading ? "Depositing..." : "Deposit"}
            </Button>
          </div>
        </div>

        {/* Redeem Section */}
        <div className="space-y-3">
          <h3 className="font-medium text-gray-900">Redeem Shares</h3>
          <div className="flex space-x-2">
            <Input
              type="number"
              placeholder="Shares"
              value={redeemShares}
              onChange={(e) => setRedeemShares(e.target.value)}
              className="flex-1"
            />
            <Button
              onClick={handleRedeem}
              disabled={!evmAddress || !redeemShares || isLoading}
              variant="outline"
              className="border-green-200 text-green-700 hover:bg-green-50"
            >
              {isLoading ? "Redeeming..." : "Redeem"}
            </Button>
          </div>
        </div>

        {!evmAddress && (
          <div className="text-center py-4">
            <p className="text-gray-500">Connect your wallet to start trading</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
