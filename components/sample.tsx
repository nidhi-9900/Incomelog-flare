// components/sample.tsx
"use client";

import { useState } from "react";
import { useAccount } from "wagmi";
import { useIncomeContract } from "@/hooks/useContract";

const SampleIntregation = () => {
  const { isConnected } = useAccount();
  const [note, setNote] = useState("");
  const [amount, setAmount] = useState("");

  const { data, actions, state } = useIncomeContract();

  const handleAddIncome = async () => {
    if (!note || !amount) return;
    try {
      await actions.addIncome(amount, note);
      setNote("");
      setAmount("");
    } catch (err) {
      console.error("Error:", err);
    }
  };

  if (!isConnected) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="max-w-md w-full">
          <h2 className="text-2xl font-bold text-foreground">Income Log</h2>
          <p className="text-muted-foreground">
            Please connect your wallet to interact with the contract.
          </p>
        </div>
      </div>
    );
  }

  const canAddIncome = !!note && !!amount;

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">Income Log</h1>
          <p className="text-muted-foreground text-sm mt-1">
            Record on-chain income entries with amount and notes.
          </p>
        </div>

        {/* Contract Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <div className="bg-card border border-border rounded-lg p-4">
            <p className="text-muted-foreground text-xs uppercase tracking-wide mb-2">
              Contract Balance
            </p>
            <p className="text-2xl font-semibold text-foreground">
              {data.contractBalance} FLR
            </p>
          </div>
          <div className="bg-card border border-border rounded-lg p-4">
            <p className="text-muted-foreground text-xs uppercase tracking-wide mb-2">
              Total Entries
            </p>
            <p className="text-2xl font-semibold text-foreground">
              {data.totalEntries}
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="space-y-6">
          {/* Step 1: Income Note */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs font-bold">
                1
              </span>
              <label className="block text-sm font-medium text-foreground">
                Income Note
              </label>
            </div>
            <input
              type="text"
              placeholder="Salary, freelance work, gift..."
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="w-full px-4 py-2 bg-card border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
            />
          </div>

          {/* Step 2: Amount */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs font-bold">
                2
              </span>
              <label className="block text-sm font-medium text-foreground">
                Amount (FLR)
              </label>
            </div>
            <input
              type="number"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              step="0.01"
              min="0"
              className="w-full px-4 py-2 bg-card border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
            />
          </div>

          {/* Add Income Button */}
          <button
            onClick={handleAddIncome}
            disabled={state.isLoading || state.isPending || !canAddIncome}
            className="w-full px-6 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity"
          >
            {state.isLoading || state.isPending ? "Adding Income..." : "Add Income Entry"}
          </button>
        </div>

        {/* Status Messages */}
        {state.hash && (
          <div className="mt-6 p-4 bg-card border border-border rounded-lg">
            <p className="text-xs text-muted-foreground uppercase tracking-wide mb-2">
              Transaction Hash
            </p>
            <p className="text-sm font-mono text-foreground break-all mb-3">
              {state.hash}
            </p>
            {state.isConfirming && (
              <p className="text-sm text-primary">Waiting for confirmation...</p>
            )}
            {state.isConfirmed && (
              <p className="text-sm text-green-500">Transaction confirmed!</p>
            )}
          </div>
        )}

        {state.error && (
          <div className="mt-6 p-4 bg-card border border-destructive rounded-lg">
            <p className="text-sm text-destructive-foreground">
              Error: {state.error.message}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SampleIntregation;
