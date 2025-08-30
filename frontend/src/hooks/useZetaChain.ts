import { useState, useCallback } from 'react';
import { useAccount, useContractRead, useContractWrite, useWaitForTransaction } from 'wagmi';
import { parseEther, formatEther } from 'viem';
import { toast } from 'sonner';
import NiraLendingVaultABI from '@/abis/NiraLendingVault.json';
import { getCurrentNetworkConfig, getConnectedChainConfig } from '@/config/contracts';

export interface UserDeposit {
  amount: string;
  chainId: number;
  timestamp: number;
  isActive: boolean;
}

export interface Microloan {
  loanId: number;
  borrower: string;
  amount: string;
  chainId: number;
  timestamp: number;
  purpose: string;
  isActive: boolean;
  aiRecommendation: string;
}

export interface VaultStats {
  totalPooled: string;
  totalLoans: number;
  activeLoans: number;
}

export const useZetaChain = () => {
  const { address } = useAccount();
  const [isLoading, setIsLoading] = useState(false);
  
  const networkConfig = getCurrentNetworkConfig();

  // Contract instance
  const contractConfig = {
    address: networkConfig.niraVault as `0x${string}`,
    abi: NiraLendingVaultABI,
  };

  // Read vault statistics
  const { data: vaultStats, refetch: refetchVaultStats } = useContractRead({
    ...contractConfig,
    functionName: 'getVaultStats',
    watch: true,
  });

  // Read user deposits
  const { data: userDeposits, refetch: refetchUserDeposits } = useContractRead({
    ...contractConfig,
    functionName: 'getUserDeposits',
    args: address ? [address] : undefined,
    enabled: !!address,
    watch: true,
  });

  // Read user total deposited
  const { data: userTotalDeposited, refetch: refetchUserTotal } = useContractRead({
    ...contractConfig,
    functionName: 'userTotalDeposited',
    args: address ? [address] : undefined,
    enabled: !!address,
    watch: true,
  });

  // Fund microloan function
  const { data: fundMicroloanData, write: fundMicroloan, isLoading: isFundingLoan } = useContractWrite({
    ...contractConfig,
    functionName: 'fundMicroloan',
  });

  // Wait for fund microloan transaction
  const { isLoading: isWaitingForFund } = useWaitForTransaction({
    hash: fundMicroloanData?.hash,
    onSuccess: () => {
      toast.success('Microloan funded successfully!');
      refetchVaultStats();
    },
    onError: (error) => {
      toast.error(`Failed to fund microloan: ${error.message}`);
    },
  });

  // Request AI recommendation function
  const { data: aiRecommendationData, write: requestAIRecommendation, isLoading: isRequestingAI } = useContractWrite({
    ...contractConfig,
    functionName: 'requestAIRecommendation',
  });

  // Wait for AI recommendation transaction
  const { isLoading: isWaitingForAI } = useWaitForTransaction({
    hash: aiRecommendationData?.hash,
    onSuccess: () => {
      toast.success('AI recommendation requested!');
    },
    onError: (error) => {
      toast.error(`Failed to request AI recommendation: ${error.message}`);
    },
  });

  // Get AI recommendation for a potential loan
  const getAILoanRecommendation = useCallback(async (
    borrower: string,
    amount: string,
    purpose: string
  ): Promise<string> => {
    try {
      // This would be a read call to get the AI recommendation
      // For now, we'll return a placeholder
      return `AI Recommendation: Loan of ${amount} USDC for ${purpose} is recommended for ${borrower}`;
    } catch (error) {
      console.error('Error getting AI recommendation:', error);
      throw error;
    }
  }, []);

  // Fund a microloan
  const fundLoan = useCallback(async (
    borrower: string,
    amount: string,
    destinationChain: number,
    purpose: string
  ) => {
    if (!fundMicroloan) {
      toast.error('Contract not ready');
      return;
    }

    try {
      setIsLoading(true);
      
      // Convert amount to wei (assuming 6 decimals for USDC)
      const amountInWei = parseEther(amount, 'wei');
      
      fundMicroloan({
        args: [borrower, amountInWei, BigInt(destinationChain), purpose],
      });
    } catch (error) {
      console.error('Error funding loan:', error);
      toast.error('Failed to fund loan');
    } finally {
      setIsLoading(false);
    }
  }, [fundMicroloan]);

  // Request AI recommendation
  const requestRecommendation = useCallback(async (
    amount: string,
    purpose: string
  ) => {
    if (!requestAIRecommendation) {
      toast.error('Contract not ready');
      return;
    }

    try {
      setIsLoading(true);
      
      // Convert amount to wei (assuming 6 decimals for USDC)
      const amountInWei = parseEther(amount, 'wei');
      
      requestAIRecommendation({
        args: [amountInWei, purpose],
      });
    } catch (error) {
      console.error('Error requesting AI recommendation:', error);
      toast.error('Failed to request AI recommendation');
    } finally {
      setIsLoading(false);
    }
  }, [requestAIRecommendation]);

  // Get loan details
  const getLoan = useCallback(async (loanId: number): Promise<Microloan | null> => {
    try {
      // This would be a read call to get loan details
      // For now, we'll return a placeholder
      return {
        loanId,
        borrower: '0x0000000000000000000000000000000000000000',
        amount: '0',
        chainId: 1,
        timestamp: Date.now(),
        purpose: 'Sample loan',
        isActive: true,
        aiRecommendation: 'Sample AI recommendation',
      };
    } catch (error) {
      console.error('Error getting loan:', error);
      return null;
    }
  }, []);

  // Get borrower loans
  const getBorrowerLoans = useCallback(async (borrower: string): Promise<number[]> => {
    try {
      // This would be a read call to get borrower loans
      // For now, we'll return a placeholder
      return [1, 2, 3];
    } catch (error) {
      console.error('Error getting borrower loans:', error);
      return [];
    }
  }, []);

  // Check if user is authorized loan officer
  const { data: isAuthorizedOfficer } = useContractRead({
    ...contractConfig,
    functionName: 'isAuthorizedOfficer',
    args: address ? [address] : undefined,
    enabled: !!address,
  });

  // Format vault stats
  const formattedVaultStats: VaultStats | null = vaultStats ? {
    totalPooled: formatEther(vaultStats[0], 'wei'),
    totalLoans: Number(vaultStats[1]),
    activeLoans: Number(vaultStats[2]),
  } : null;

  // Format user deposits
  const formattedUserDeposits: UserDeposit[] = userDeposits ? userDeposits.map((deposit: any) => ({
    amount: formatEther(deposit.amount, 'wei'),
    chainId: Number(deposit.chainId),
    timestamp: Number(deposit.timestamp),
    isActive: deposit.isActive,
  })) : [];

  // Format user total deposited
  const formattedUserTotalDeposited = userTotalDeposited ? formatEther(userTotalDeposited, 'wei') : '0';

  return {
    // State
    isLoading: isLoading || isFundingLoan || isWaitingForFund || isRequestingAI || isWaitingForAI,
    isAuthorizedOfficer: isAuthorizedOfficer || false,
    
    // Data
    vaultStats: formattedVaultStats,
    userDeposits: formattedUserDeposits,
    userTotalDeposited: formattedUserTotalDeposited,
    
    // Functions
    fundLoan,
    requestRecommendation,
    getAILoanRecommendation,
    getLoan,
    getBorrowerLoans,
    
    // Refetch functions
    refetchVaultStats,
    refetchUserDeposits,
    refetchUserTotal,
    
    // Network config
    networkConfig,
  };
};
