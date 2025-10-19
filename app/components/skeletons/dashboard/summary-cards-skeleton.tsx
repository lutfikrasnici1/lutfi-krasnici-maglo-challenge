import { SummaryCardSkeleton } from "@/app/components/skeletons/dashboard";

export const SummaryCardsSkeleton = () => (
  <div className="grid grid-cols-1 md:grid-cols-3 gap-[25px]">
    <SummaryCardSkeleton />
    <SummaryCardSkeleton />
    <SummaryCardSkeleton />
  </div>
);
