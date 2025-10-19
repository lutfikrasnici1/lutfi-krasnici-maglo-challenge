export type WorkingCapital = {
  period: string;
  currency: string;
  data: { month: string; income: number; expense: number; net: number }[];
  summary: { totalIncome: number; totalExpense: number; netBalance: number };
};
