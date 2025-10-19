import { TransactionStatus } from "../enums/transaction.status.enum";

export type Transaction = {
  id: string;
  name: string;
  business: string;
  type: string;
  amount: number;
  currency: string;
  date: Date;
  status: TransactionStatus;
  image: string;
};
