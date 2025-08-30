"use client";

import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Vault } from "@/config/vaults";
import { NETWORKS } from "@/config/networks";
import { Globe, TrendingUp, Zap } from "lucide-react";

interface VaultCardProps {
  vault: Vault;
}

/**
 * Vault card component for displaying cross-chain vault information
 * Features Nira branding and ZetaChain integration
 */
export default function VaultCard({ vault }: VaultCardProps) {
  const supportedNetworks = vault.supportedChains.map(
    (chainId) => Object.values(NETWORKS).find(network => network.chainId === chainId)?.name
  ).filter(Boolean);

  return (
    <Card className="h-full card-hover">
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-nira-gradient rounded-xl flex items-center justify-center shadow-lg nira-glow">
            <Globe className="w-6 h-6 text-white" />
          </div>
          <div>
            <CardTitle className="text-left">{vault.name}</CardTitle>
            <CardDescription>
              Cross-Chain {vault.baseAsset.symbol} Lending
            </CardDescription>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground">
          {vault.description}
        </p>

        <div>
          <p className="text-xs text-muted-foreground mb-2 flex items-center gap-1">
            <Zap className="w-3 h-3" />
            Supported Chains:
          </p>
          <div className="flex flex-wrap gap-1">
            {supportedNetworks.map((networkName, index) => (
              <Badge key={index} variant="secondary" className="text-xs">
                {networkName}
              </Badge>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between pt-2">
          <div className="text-sm">
            <span className="text-muted-foreground">Cross-Chain:</span>
            <Badge 
              variant="default"
              className="ml-2 bg-secondary text-secondary-foreground"
            >
              <TrendingUp className="w-3 h-3 mr-1" />
              Active
            </Badge>
          </div>
          <Button asChild className="bg-primary hover:bg-primary-600">
            <Link href={`/vaults/${vault.id}`}>
              View Vault
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}