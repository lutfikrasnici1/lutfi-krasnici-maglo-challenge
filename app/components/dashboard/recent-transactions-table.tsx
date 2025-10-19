import { ArrowIcon } from "@/app/components/common/icons";
import { Transaction } from "@/app/types/transaction.type";
import Image from "next/image";
import currency from "currency.js";
import { formatDate } from "date-fns";

import Link from "next/link";

export function RecentTransactionsTable({
  transactions,
}: {
  transactions: Transaction[];
}) {
  return (
    <div className="rounded-2xl bg-white py-5 px-6  border border-gray-3">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-slate-900">
          Recent Transaction
        </h2>
        <Link
          className="flex items-center gap-1 text-sm font-medium text-teal-500 hover:text-teal-600 transition-colors"
          href="/transactions"
        >
          View All
          <ArrowIcon />
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr>
              <th className="text-xs font-semibold text-2 uppercase tracking-wider text-left pb-5">
                Name/Business
              </th>
              <th className="text-xs font-semibold text-2 uppercase tracking-wider text-center pb-5 hidden md:table-cell">
                Type
              </th>
              <th className="text-xs font-semibold text-2 uppercase tracking-wider text-center pb-5">
                Amount
              </th>
              <th className="text-xs font-semibold text-2 uppercase tracking-wider text-center pb-5 hidden md:table-cell">
                Date
              </th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((transaction) => (
              <tr
                key={transaction.id}
                className="border-b border-gray-3 last:border-0"
              >
                <td className="py-4">
                  <div className="flex flex-row ">
                    <div className="w-10 h-10 rounded-lg bg-gray-3 mr-4">
                      <Image
                        src={transaction.image}
                        alt={transaction.name}
                        width={40}
                        height={40}
                        className="w-full h-full object-contain object-center rounded-[5px]"
                      />
                    </div>
                    <div>
                      <div className="font-medium text-1">
                        {transaction.name}
                      </div>
                      <div className="text-sm text-2">
                        {transaction.business}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="py-4 text-2 text-center font-medium hidden md:table-cell">
                  {transaction?.type}
                </td>
                <td className="font-semibold text-1 text-center">
                  {currency(transaction.amount, {
                    symbol:
                      transaction.currency === "TRY"
                        ? "₺"
                        : transaction.currency,
                  }).format({})}
                </td>
                <td className="text-2 text-center font-medium hidden md:table-cell">
                  {formatDate(transaction.date, "dd MMM yyyy")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
