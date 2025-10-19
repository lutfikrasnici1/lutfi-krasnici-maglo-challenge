export type FinancialSummary = {
  amount: number;
  currency: string;
  change: {
    percentage: number;
    trend: string;
  };
};
