export const SummaryCardSkeleton = () => {
  return (
    <div className="py-6 px-5 rounded-[10px] flex flex-row gap-x-[15px] bg-gray-2 animate-pulse">
      <div className="rounded-full min-w-[42px] min-h-[42px] max-w-[42px] max-h-[42px] bg-[#EBE8E8] relative overflow-hidden">
        <div className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      </div>

      <div className="flex flex-col gap-2.5 flex-1">
        <div className="h-3.5 w-24 bg-[#EBE8E8] rounded relative overflow-hidden">
          <div className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        </div>

        <div className="h-[18px] w-32 bg-[#EBE8E8] rounded relative overflow-hidden">
          <div className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        </div>
      </div>
    </div>
  );
};
