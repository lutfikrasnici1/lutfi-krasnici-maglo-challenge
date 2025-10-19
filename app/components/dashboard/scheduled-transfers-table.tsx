import { ArrowIcon } from "@/app/components/common/icons";

import Image from "next/image";
import currency from "currency.js";
import { formatDate } from "date-fns";
import Link from "next/link";
import { Transfer } from "@/app/types/transfer.type";

export function ScheduledTransfersTable({
  transfers,
}: {
  transfers: Transfer[];
}) {
  return (
    <div className="rounded-2xl bg-white py-5 px-6  border border-gray-3">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-slate-900">
          Scheduled Transfers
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
          <tbody>
            {transfers.map((transfer) => (
              <tr
                key={transfer.id}
                className="border-b border-gray-3 last:border-0"
              >
                <td className="py-4">
                  <div className="flex flex-row items-center">
                    <div className="w-8 h-8 bg-gray-3 mr-4 rounded-full">
                      <Image
                        src={transfer.image}
                        alt={transfer.name}
                        width={33}
                        height={33}
                        className="object-contain object-center rounded-full"
                        unoptimized
                      />
                    </div>
                    <div>
                      <div className="font-medium text-1">{transfer.name}</div>
                      <div className="text-sm text-2">
                        {formatDate(transfer.date, "MMMM d, yyyy 'at' HH:mm")}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="font-semibold text-1 text-center">
                  {currency(transfer.amount, {
                    symbol:
                      transfer.currency === "TRY" ? "₺" : transfer.currency,
                  }).format({})}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
