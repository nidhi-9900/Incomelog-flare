// hooks/useContract.ts
"use client";

import { useEffect, useState } from "react";
import {
  useAccount,
  useReadContract,
  useWriteContract,
  useWaitForTransactionReceipt,
} from "wagmi";
import { formatEther, parseEther } from "viem";
import { contractABI, contractAddress } from "@/lib/contract";

export interface IncomeEntry {
  from: string;
  amount: string;
  timestamp: number;
  note: string;
}

export interface ContractData {
  contractBalance: string;
  totalEntries: number;
}

export interface ContractState {
  isLoading: boolean;
  isPending: boolean;
  isConfirming: boolean;
  isConfirmed: boolean;
  hash: `0x${string}` | undefined;
  error: Error | null;
}

export interface ContractActions {
  addIncome: (amount: string, note: string) => Promise<void>;
}

export const useIncomeContract = () => {
  const { address } = useAccount();
  const [isLoading, setIsLoading] = useState(false);

  const { data: contractBalance, refetch: refetchBalance } = useReadContract({
    address: contractAddress,
    abi: contractABI,
    functionName: "getContractBalance",
  });

  const { data: totalEntries, refetch: refetchTotalEntries } = useReadContract({
    address: contractAddress,
    abi: contractABI,
    functionName: "getTotalEntries",
  });

  const {
    writeContractAsync,
    data: hash,
    error,
    isPending,
  } = useWriteContract();

  const {
    isLoading: isConfirming,
    isSuccess: isConfirmed,
  } = useWaitForTransactionReceipt({
    hash,
  });

  useEffect(() => {
    if (isConfirmed) {
      refetchBalance();
      refetchTotalEntries();
    }
  }, [isConfirmed, refetchBalance, refetchTotalEntries]);

  const addIncome = async (amount: string, note: string) => {
    if (!address || !amount) return;

    try {
      setIsLoading(true);
      await writeContractAsync({
        address: contractAddress,
        abi: contractABI,
        functionName: "addIncome",
        args: [note],
        value: parseEther(amount),
      });
    } catch (err) {
      console.error("Error adding income:", err);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const data: ContractData = {
    contractBalance: contractBalance ? formatEther(contractBalance as bigint) : "0",
    totalEntries: totalEntries ? Number(totalEntries as bigint) : 0,
  };

  const actions: ContractActions = {
    addIncome,
  };

  const state: ContractState = {
    isLoading: isLoading || isPending || isConfirming,
    isPending,
    isConfirming,
    isConfirmed,
    hash,
    error: (error as Error) ?? null,
  };

  return {
    data,
    actions,
    state,
  };
};
