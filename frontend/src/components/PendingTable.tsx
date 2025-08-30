"use client";

import { useAccount } from 'wagmi';
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, CheckCircle, AlertCircle, ArrowRight } from "lucide-react";

interface PendingRequest {
  requestId: string;
  type: 'DEPOSIT' | 'REDEEM';
  originChain: string;
  destChain: string;
  status: 'PENDING' | 'IN_FLIGHT' | 'CLAIMABLE' | 'CLAIMED' | 'FAILED';
  amount: string;
  asset: string;
  createdAt: number;
  events: Array<{
    timestamp: number;
    label: string;
    txUrl?: string;
  }>;
}

/**
 * Pending table showing ongoing cross-chain operations with status tracking
 */
export default function PendingTable() {
  const { address } = useAccount();

  const { data: pendingRequests, isLoading } = useQuery({
    queryKey: ['pending-requests', address],
    queryFn: async (): Promise<PendingRequest[]> => {
      if (!address) return [];
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock data for now - will be replaced with actual API calls
      return [
        {
          requestId: '0x1234...5678',
          type: 'DEPOSIT',
          originChain: 'Arbitrum Sepolia',
          destChain: 'Base Sepolia',
          status: 'IN_FLIGHT',
          amount: '1000.00',
          asset: 'USDC',
          createdAt: Date.now() - 30000, // 30 seconds ago
          events: [
            {
              timestamp: Date.now() - 30000,
              label: 'Deposit initiated',
              txUrl: 'https://sepolia.arbiscan.io/tx/0x1234567890abcdef'
            },
            {
              timestamp: Date.now() - 15000,
              label: 'CCTP burn confirmed',
              txUrl: 'https://sepolia.arbiscan.io/tx/0xabcdef1234567890'
            }
          ]
        },
        {
          requestId: '0xabcd...1234',
          type: 'REDEEM',
          originChain: 'Base Sepolia',
          destChain: 'Arbitrum Sepolia',
          status: 'CLAIMABLE',
          amount: '500.00',
          asset: 'shares',
          createdAt: Date.now() - 180000, // 3 minutes ago
          events: [
            {
              timestamp: Date.now() - 180000,
              label: 'Redeem requested',
              txUrl: 'https://sepolia.basescan.org/tx/0x9876543210fedcba'
            },
            {
              timestamp: Date.now() - 120000,
              label: 'Request processed'
            },
            {
              timestamp: Date.now() - 60000,
              label: 'Ready to claim',
            }
          ]
        }
      ];
    },
    enabled: !!address,
    refetchInterval: 5000, // Poll every 5 seconds
    staleTime: 0,
  });

  const getStatusColor = (status: PendingRequest['status']) => {
    switch (status) {
      case 'PENDING': return 'text-yellow-600 bg-yellow-100';
      case 'IN_FLIGHT': return 'text-blue-600 bg-blue-100';
      case 'CLAIMABLE': return 'text-green-600 bg-green-100';
      case 'CLAIMED': return 'text-gray-600 bg-gray-100';
      case 'FAILED': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusIcon = (status: PendingRequest['status']) => {
    switch (status) {
      case 'PENDING': return <Clock className="w-4 h-4" />;
      case 'IN_FLIGHT': return <ArrowRight className="w-4 h-4" />;
      case 'CLAIMABLE': return <CheckCircle className="w-4 h-4" />;
      case 'CLAIMED': return <CheckCircle className="w-4 h-4" />;
      case 'FAILED': return <AlertCircle className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  if (!address) {
    return (
      <Card className="bg-gradient-to-br from-blue-50 to-green-50 border-0 shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-gray-700">
            <Clock className="w-5 h-5" />
            <span>Pending Operations</span>
          </CardTitle>
          <CardDescription>Connect wallet to view pending operations</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <p className="text-gray-500">Please connect your wallet to see pending operations</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-gradient-to-br from-blue-50 to-green-50 border-0 shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2 text-gray-700">
          <Clock className="w-5 h-5" />
          <span>Pending Operations</span>
        </CardTitle>
        <CardDescription>Track your cross-chain operations in real-time</CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="space-y-4">
            <div className="animate-pulse">
              <div className="h-24 bg-gray-200 rounded-lg"></div>
              <div className="h-24 bg-gray-200 rounded-lg mt-4"></div>
            </div>
          </div>
        ) : pendingRequests && pendingRequests.length > 0 ? (
          <div className="space-y-4">
            {pendingRequests.map((request, index) => (
              <div key={index} className="bg-white rounded-lg p-4 shadow-sm space-y-3">
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <h3 className="font-medium text-gray-900">
                        {request.type} {request.asset}
                      </h3>
                      <Badge className={getStatusColor(request.status)}>
                        <div className="flex items-center space-x-1">
                          {getStatusIcon(request.status)}
                          <span>{request.status}</span>
                        </div>
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600">
                      {request.originChain} → {request.destChain}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-semibold text-gray-900">
                      {request.amount} {request.asset}
                    </div>
                    <div className="text-xs text-gray-500">
                      {new Date(request.createdAt).toLocaleTimeString()}
                    </div>
                  </div>
                </div>
                
                <div className="space-y-2">
                  {request.events.map((event, eventIndex) => (
                    <div key={eventIndex} className="flex items-center space-x-2 text-sm">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span className="text-gray-600">{event.label}</span>
                      {event.txUrl && (
                        <a 
                          href={event.txUrl} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:text-blue-800 text-xs"
                        >
                          View →
                        </a>
                      )}
                    </div>
                  ))}
                </div>
                
                {request.status === 'CLAIMABLE' && (
                  <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
                    Claim {request.amount} {request.asset}
                  </Button>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <p className="text-gray-500">No pending operations</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}