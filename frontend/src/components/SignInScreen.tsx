"use client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Globe, Shield, Zap, Wallet } from "lucide-react";

interface SignInScreenProps {
  onConnect: (connector: any) => void;
  connectors: any[];
}

/**
 * Sign-in screen component for Nira Vault using Wagmi
 * Features cross-chain lending branding and wallet connection
 */
export default function SignInScreen({ onConnect, connectors }: SignInScreenProps) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-green-50 p-4">
      <Card className="w-full max-w-md shadow-xl border-0 bg-white/80 backdrop-blur-sm">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-green-500 rounded-2xl flex items-center justify-center shadow-lg">
              <Globe className="w-8 h-8 text-white" />
            </div>
          </div>
          <CardTitle className="text-2xl font-bold text-gray-900">Welcome to Nira Vault</CardTitle>
          <CardDescription className="text-gray-600">
            Connect your wallet to start cross-chain lending and earn yields across multiple blockchains
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
              <Shield className="w-5 h-5 text-blue-600" />
              <span className="text-sm text-blue-700">
                Secure cross-chain operations powered by ZetaChain
              </span>
            </div>
            <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg border border-green-200">
              <Zap className="w-5 h-5 text-green-600" />
              <span className="text-sm text-green-700">
                Multi-chain USDC deposits and yield farming
              </span>
            </div>
          </div>
          
          <div className="pt-4 space-y-3">
            {connectors.map((connector) => (
              <Button
                key={connector.uid}
                onClick={() => onConnect(connector)}
                className="w-full bg-gradient-to-r from-blue-600 to-green-500 hover:from-blue-700 hover:to-green-600 text-white font-semibold py-3 rounded-lg transition-all duration-200 transform hover:scale-105 shadow-lg"
              >
                <Wallet className="w-5 h-5 mr-2" />
                Connect {connector.name}
              </Button>
            ))}
          </div>
          
          <div className="text-center">
            <p className="text-xs text-gray-500">
              By connecting your wallet, you agree to our terms of service and privacy policy
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
