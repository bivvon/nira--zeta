"use client";
import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Globe, 
  TrendingUp, 
  Shield, 
  Zap, 
  ArrowUpRight, 
  ArrowDownRight,
  Sparkles,
  Activity,
  Wallet,
  Target
} from "lucide-react";

/**
 * Cross-Chain Dashboard for Nira Vault
 * 
 * Displays user's cross-chain portfolio, yields, and AI-powered optimization
 * features across multiple blockchains using ZetaChain integration.
 */
export default function CrossChainDashboard() {
  const [isOptimizing, setIsOptimizing] = useState(false);

  // Mock data for cross-chain portfolio
  const portfolioData = {
    totalValue: 125000,
    totalYield: 8750,
    apy: 12.5,
    chains: [
      {
        name: "Ethereum",
        value: 45000,
        yield: 3150,
        apy: 14.0,
        color: "bg-blue-500",
        icon: "🔵"
      },
      {
        name: "Arbitrum",
        value: 32000,
        yield: 2240,
        apy: 14.0,
        color: "bg-blue-600",
        icon: "🔷"
      },
      {
        name: "Polygon",
        value: 28000,
        yield: 1960,
        apy: 14.0,
        color: "bg-purple-500",
        icon: "🟣"
      },
      {
        name: "Base",
        value: 15000,
        yield: 1050,
        apy: 14.0,
        color: "bg-blue-400",
        icon: "🔹"
      },
      {
        name: "ZetaChain",
        value: 5000,
        yield: 350,
        apy: 14.0,
        color: "bg-primary",
        icon: "⚡"
      }
    ]
  };

  // Mock AI recommendations
  const aiRecommendations = [
    {
      type: "optimization",
      title: "Portfolio Rebalancing",
      description: "Move 20% of Ethereum holdings to ZetaChain for better yield opportunities",
      impact: "+2.3% APY",
      priority: "high"
    },
    {
      type: "opportunity",
      title: "New Yield Opportunity",
      description: "Arbitrum vault has increased capacity - consider additional deposit",
      impact: "+$1,200/year",
      priority: "medium"
    },
    {
      type: "risk",
      title: "Risk Management",
      description: "Diversify across more chains to reduce concentration risk",
      impact: "Risk -15%",
      priority: "low"
    }
  ];

  const handleOptimizePortfolio = async () => {
    setIsOptimizing(true);
    try {
      // Mock API call to backend for AI optimization
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Simulate optimization results
      console.log("Portfolio optimization completed");
      
      // In a real implementation, this would call the backend API
      // const response = await fetch('https://nira-backend.vercel.app/api/optimize-portfolio', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ portfolio: portfolioData })
      // });
      
    } catch (error) {
      console.error("Optimization failed:", error);
    } finally {
      setIsOptimizing(false);
    }
  };

  return (
    <div className="min-h-screen bg-background p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold text-foreground flex items-center gap-3">
              <Globe className="w-8 h-8 text-primary" />
              Cross-Chain Dashboard
            </h1>
            <p className="text-muted-foreground mt-2">
              Monitor your cross-chain portfolio and optimize yields across multiple blockchains
            </p>
          </div>
          <Button 
            onClick={handleOptimizePortfolio}
            disabled={isOptimizing}
            className="bg-nira-gradient hover:opacity-90 text-white px-6 py-3 font-semibold"
          >
            {isOptimizing ? (
              <>
                <Activity className="w-4 h-4 mr-2 animate-spin" />
                Optimizing...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 mr-2" />
                AI Optimize Portfolio
              </>
            )}
          </Button>
        </div>

        {/* Portfolio Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="card-hover">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Portfolio Value</CardTitle>
              <Wallet className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${portfolioData.totalValue.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                Across {portfolioData.chains.length} chains
              </p>
            </CardContent>
          </Card>

          <Card className="card-hover">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Yield Earned</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-secondary">${portfolioData.totalYield.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                +{portfolioData.apy}% APY average
              </p>
            </CardContent>
          </Card>

          <Card className="card-hover">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Cross-Chain Efficiency</CardTitle>
              <Target className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">94.2%</div>
              <p className="text-xs text-muted-foreground">
                Optimal distribution achieved
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Chain Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-primary" />
                Chain Distribution
              </CardTitle>
              <CardDescription>
                Your USDC deposits across different blockchains
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {portfolioData.chains.map((chain, index) => (
                <div key={chain.name} className="flex items-center justify-between p-4 bg-muted rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className={`w-3 h-3 ${chain.color} rounded-full`}></div>
                    <div>
                      <div className="font-medium">{chain.name}</div>
                      <div className="text-sm text-muted-foreground">{chain.apy}% APY</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-medium">${chain.value.toLocaleString()}</div>
                    <div className="text-sm text-secondary">+${chain.yield.toLocaleString()}</div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* AI Recommendations */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-secondary" />
                AI Recommendations
              </CardTitle>
              <CardDescription>
                Optimize your portfolio with AI-powered insights
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {aiRecommendations.map((rec, index) => (
                <div key={index} className="p-4 border border-border rounded-lg">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-medium">{rec.title}</h4>
                    <Badge 
                      variant={rec.priority === 'high' ? 'destructive' : rec.priority === 'medium' ? 'default' : 'secondary'}
                      className="text-xs"
                    >
                      {rec.priority}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{rec.description}</p>
                  <div className="flex items-center text-sm">
                    <span className="text-secondary font-medium">{rec.impact}</span>
                    <ArrowUpRight className="w-4 h-4 ml-1 text-secondary" />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* ZetaChain Integration Info */}
        <Card className="bg-gradient-to-r from-primary-50 to-secondary-50 border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-primary" />
              ZetaChain Integration
            </CardTitle>
            <CardDescription>
              Powered by Universal Smart Contracts for seamless cross-chain operations
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span>Universal Smart Contracts</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-secondary rounded-full"></div>
                <span>Cross-Chain Asset Bridging</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span>Decentralized Oracle Network</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
