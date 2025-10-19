import { TransferStatus } from "../enums/transfer.status.enum";

export type Transfer = {
  id: string;
  name: string;
  image: string;
  date: Date;
  amount: number;
  currency: string;
  status: TransferStatus;
};
