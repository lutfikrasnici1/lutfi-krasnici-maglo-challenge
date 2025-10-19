"use server";

import { BankCard } from "../types/bank-card.type";
import { FinancialSummary } from "../types/financial-summary.type";
import { Transaction } from "../types/transaction.type";
import { Transfer } from "../types/transfer.type";
import { WorkingCapital } from "../types/working-capital.type";
import { request } from "../utils/api";
import { buildQuery } from "../utils/query-builder";

export async function getFinancialSummary() {
  const response = await request<{
    totalBalance: FinancialSummary;
    totalExpense: FinancialSummary;
    totalSavings: FinancialSummary;
    lastUpdated: Date;
  }>("GET", `/financial/summary`);
  return response;
}

export async function getWorkingCapital() {
  const response = await request<WorkingCapital>(
    "GET",
    `/financial/working-capital`
  );
  return response;
}

export async function getWallets() {
  const response = await request<{ cards: BankCard[] }>(
    "GET",
    `/financial/wallet`
  );
  return response;
}

export async function getRecentTransactions({ limit }: { limit: number }) {
  const query = buildQuery({ limit });
  const response = await request<{
    transactions: Transaction[];
    summary: { totalIncome: number; totalExpense: number; count: number };
  }>("GET", `/financial/transactions/recent?${query}`);
  return response;
}

export async function getScheduledTransfers() {
  const response = await request<{
    transfers: Transfer[];
    summary: { totalScheduledAmount: number; count: number };
  }>("GET", `/financial/transfers/scheduled`);
  return response;
}
