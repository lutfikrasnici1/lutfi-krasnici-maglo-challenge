export const WalletCardSkeleton = ({
  isDark = false,
}: {
  isDark?: boolean;
}) => {
  return (
    <div
      className="relative w-full h-56 rounded-3xl p-6 flex flex-col justify-between  overflow-hidden"
      style={{
        background: isDark
          ? `linear-gradient(104.3deg, #4A4A49 2.66%, #20201F 90.57%)`
          : `linear-gradient(180deg, rgba(255, 255, 255, 0.4) 0%, rgba(255, 255, 255, 0.1) 100%)`,
        backdropFilter: isDark ? "" : `blur(10px)`,
      }}
    >
      <div className="absolute inset-0 shimmer" />

      <div className="flex flex-row items-center gap-x-2 relative z-10">
        <div
          className="h-6 w-24 rounded"
          style={{
            backgroundColor: isDark
              ? "rgba(255, 255, 255, 0.2)"
              : "rgba(255, 255, 255, 0.6)",
          }}
        />
        <div
          className="w-[1px] h-[20px]"
          style={{
            background: isDark ? "#626261" : "#ffffff",
          }}
        />
        <div
          className="h-4 w-16 rounded"
          style={{
            backgroundColor: isDark
              ? "rgba(98, 98, 97, 0.5)"
              : "rgba(255, 255, 255, 0.6)",
          }}
        />
      </div>

      <div className="flex items-center gap-3 relative z-10">
        <div
          className="w-9 h-9 rounded"
          style={{
            backgroundColor: isDark
              ? "rgba(255, 255, 255, 0.2)"
              : "rgba(54, 59, 65, 0.3)",
          }}
        />
        <div
          className="w-9 h-9 rounded ml-auto"
          style={{
            backgroundColor: isDark
              ? "rgba(255, 255, 255, 0.2)"
              : "rgba(54, 59, 65, 0.3)",
          }}
        />
      </div>

      <div className="relative z-10">
        <div
          className="h-7 w-64 rounded mb-2"
          style={{
            backgroundColor: isDark
              ? "rgba(255, 255, 255, 0.2)"
              : "rgba(27, 33, 45, 0.3)",
            marginBottom: isDark ? "40px" : "8px",
          }}
        />
        <div className="flex items-end justify-between">
          {!isDark && (
            <div
              className="h-4 w-16 rounded"
              style={{
                backgroundColor: "rgba(27, 33, 45, 0.3)",
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
};
