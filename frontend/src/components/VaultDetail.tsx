"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Header from "@/components/Header";
import TradingCard from "@/components/TradingCard";
import { SharesTable } from "@/components/SharesTable";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Vault } from "@/config/vaults";
import { NETWORKS } from "@/config/networks";
import { Globe, TrendingUp, Zap, Shield, Sparkles, AlertTriangle } from "lucide-react";

interface VaultDetailProps {
  vault: Vault;
}

interface VaultHolding {
  chainName: string;
  asset: string;
  amount: string;
  value: string;
}

interface VaultData {
  nav: string;
  totalAssets: string;
  apy: string;
  lastUpdated: string;
}

/**
 * Vault detail component showing cross-chain charts, holdings, and trading interface
 * Features Nira branding and ZetaChain integration
 */
export default function VaultDetail({ vault }: VaultDetailProps) {
  const [activeTab, setActiveTab] = useState<'nav' | 'composition'>('nav');

  const supportedNetworks = vault.supportedChains.map(
    (chainId) => Object.values(NETWORKS).find(network => network.chainId === chainId)
  ).filter(Boolean);

  // Fetch real vault data from the API with proper error handling
  const { 
    data: vaultData, 
    isLoading: vaultLoading, 
    error: vaultError,
    refetch: refetchVaultData 
  } = useQuery({
    queryKey: ['vault-nav', vault.id],
    queryFn: async (): Promise<VaultData> => {
      try {
      const response = await fetch(`/api/vault/${vault.id}/nav`);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        
        // Validate the response data
        if (!data || typeof data.nav !== 'string') {
          throw new Error('Invalid vault data received');
        }
        
        return {
          nav: data.nav || '1.00',
          totalAssets: data.totalAssets || '0',
          apy: data.apy || '0.00',
          lastUpdated: data.lastUpdated || new Date().toISOString()
        };
      } catch (error) {
        console.error('Failed to fetch vault data:', error);
        throw error;
      }
    },
    refetchInterval: 30000, // Refresh every 30 seconds
    staleTime: 15000,
    retry: 3,
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
  });

  // Handle error state
  if (vaultError) {
    return (
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-1 container mx-auto px-4 py-8">
          <div className="max-w-7xl mx-auto">
            <Alert variant="destructive" className="mb-6">
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>
                Failed to load vault data. Please try again.
                <Button 
                  variant="link" 
                  className="p-0 h-auto font-normal ml-2"
                  onClick={() => refetchVaultData()}
                >
                  Retry
                </Button>
              </AlertDescription>
            </Alert>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto space-y-6">
          {/* Vault Header */}
          <Card className="card-hover">
            <CardHeader>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-nira-gradient rounded-2xl flex items-center justify-center shadow-lg nira-glow">
                  <Globe className="w-8 h-8 text-white" />
                </div>
                <div className="flex-1">
                  <CardTitle className="text-2xl flex items-center gap-2">
                    {vault.name}
                    <Badge variant="default" className="bg-secondary text-secondary-foreground">
                      <Zap className="w-3 h-3 mr-1" />
                      Cross-Chain
                    </Badge>
                  </CardTitle>
                  <CardDescription className="text-base mt-1">{vault.description}</CardDescription>
                  <div className="flex items-center gap-4 mt-3">
                    <span className="text-sm text-muted-foreground">
                      Base Asset: <span className="font-medium text-foreground">{vault.baseAsset.symbol}</span>
                    </span>
                    <span className="text-sm text-muted-foreground">
                      NAV: {vaultLoading ? (
                        <Skeleton className="inline-block w-12 h-4" />
                      ) : (
                        <span className="font-medium text-foreground">
                          ${vaultData?.nav || '1.00'}
                        </span>
                      )}
                    </span>
                    {vaultData?.totalAssets && (
                      <span className="text-sm text-muted-foreground">
                        TVL: <span className="font-medium text-foreground">
                          ${parseFloat(vaultData.totalAssets).toLocaleString(undefined, { maximumFractionDigits: 2 })}
                        </span>
                      </span>
                    )}
                    {vaultData?.apy && (
                      <span className="text-sm text-muted-foreground">
                        APY: <span className="font-medium text-foreground text-green-600">
                          {parseFloat(vaultData.apy).toFixed(2)}%
                        </span>
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mt-4">
                <Badge variant="outline" className="border-primary text-primary">
                  <Shield className="w-3 h-3 mr-1" />
                  ZetaChain Powered
                </Badge>
                {supportedNetworks.map((network, index) => (
                  <Badge key={index} variant="secondary">
                    {network?.name}
                  </Badge>
                ))}
              </div>
            </CardHeader>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Trading Interface */}
            <div className="lg:col-span-2">
              <TradingCard vault={vault} />
            </div>

            {/* Vault Stats */}
            <div className="space-y-6">
              {/* Cross-Chain Stats */}
              <Card className="card-hover">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-primary" />
                    Cross-Chain Performance
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Total APY</span>
                    <span className="font-semibold text-secondary">14.2%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Chains Active</span>
                    <span className="font-semibold text-primary">{supportedNetworks.length}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Efficiency Score</span>
                    <span className="font-semibold text-primary">94.2%</span>
                  </div>
                </CardContent>
              </Card>

              {/* AI Optimization */}
              <Card className="card-hover bg-gradient-to-br from-primary-50 to-secondary-50 border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-secondary" />
                    AI Optimization
                  </CardTitle>
                  <CardDescription>
                    Optimize your cross-chain portfolio
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="w-full bg-nira-gradient hover:opacity-90 text-white">
                    <Sparkles className="w-4 h-4 mr-2" />
                    Optimize Portfolio
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Tabs */}
          <Card>
            <CardHeader>
              <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as 'nav' | 'composition')}>
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="nav">NAV History</TabsTrigger>
                  <TabsTrigger value="composition">Cross-Chain Composition</TabsTrigger>
                </TabsList>
              </Tabs>
            </CardHeader>
            <CardContent>
              <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as 'nav' | 'composition')}>
                <TabsContent value="nav" className="space-y-4">
                  <div className="text-center py-8">
                    <TrendingUp className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">NAV Performance</h3>
                    <p className="text-muted-foreground">
                      Track the Net Asset Value performance across all supported chains
                    </p>
                  </div>
                </TabsContent>
                <TabsContent value="composition" className="space-y-4">
                  <SharesTable vault={vault} />
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
