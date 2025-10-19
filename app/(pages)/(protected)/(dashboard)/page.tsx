import {
  getFinancialSummary,
  getRecentTransactions,
  getScheduledTransfers,
  getWallets,
  getWorkingCapital,
} from "@/app/actions/financial.actions";
import {
  RecentTransactionsTable,
  ScheduledTransfersTable,
  SummaryCards,
  WalletCards,
  WorkingCapitalChart,
} from "@/app/components/dashboard";

export default async function Page() {
  const { data: financialSummaryData } = await getFinancialSummary();
  const { data: recentTransactionsData } = await getRecentTransactions({
    limit: 5,
  });
  const { data: scheduledTransfersData } = await getScheduledTransfers();
  const { data: walletCardsData } = await getWallets();
  const { data: workingCapitalData } = await getWorkingCapital();

  return (
    <div className="grid md:grid-cols-10 md:gap-10">
      <div className="md:col-span-7 space-y-[30px]">
        <SummaryCards
          totalBalance={financialSummaryData?.totalBalance}
          totalExpense={financialSummaryData?.totalExpense}
          totalSavings={financialSummaryData?.totalSavings}
        />
        <WorkingCapitalChart chartData={workingCapitalData} />
        <RecentTransactionsTable
          transactions={recentTransactionsData?.transactions ?? []}
        />
      </div>
      <div className="md:col-span-3 space-y-[30px] mt-[30px] md:mt-[unset] ">
        <WalletCards cards={walletCardsData?.cards ?? []} />
        <ScheduledTransfersTable
          transfers={scheduledTransfersData?.transfers ?? []}
        />
      </div>
    </div>
  );
}
