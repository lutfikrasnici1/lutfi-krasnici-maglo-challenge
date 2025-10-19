import {
  RecentTransactionsSkeleton,
  ScheduledTransfersTableSkeleton,
  SummaryCardsSkeleton,
  WalletCardsSkeleton,
  WorkingCapitalChartSkeleton,
} from "@/app/components/skeletons/dashboard";

export default function Loading() {
  return (
    <div className="grid md:grid-cols-10 md:gap-10">
      <div className="md:col-span-7 space-y-[30px]">
        <SummaryCardsSkeleton />
        <WorkingCapitalChartSkeleton />
        <RecentTransactionsSkeleton />
      </div>
      <div className="md:col-span-3 space-y-[30px] mt-[30px] md:mt-[unset] ">
        <WalletCardsSkeleton />
        <ScheduledTransfersTableSkeleton />
      </div>
    </div>
  );
}
