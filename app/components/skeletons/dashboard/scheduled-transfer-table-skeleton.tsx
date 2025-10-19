export function ScheduledTransfersTableSkeleton() {
  return (
    <div className="rounded-2xl bg-white py-5 px-6 border border-gray-2">
      <div className="flex items-center justify-between mb-6">
        <div className="h-7 w-48 bg-gray-2 rounded animate-shimmer" />

        <div className="h-5 w-20 bg-gray-2 rounded animate-shimmer" />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <tbody>
            {[...Array(5)].map((_, index) => (
              <tr key={index} className="border-b border-gray-2 last:border-0">
                <td className="py-4">
                  <div className="flex flex-row items-center">
                    <div className="w-8 h-8 bg-gray-2 rounded-full mr-4 animate-shimmer" />

                    <div className="flex-1">
                      <div className="h-5 w-32 bg-gray-2 rounded mb-2 animate-shimmer" />

                      <div className="h-4 w-48 bg-gray-2 rounded animate-shimmer" />
                    </div>
                  </div>
                </td>

                <td className="text-center">
                  <div className="h-5 w-24 bg-gray-2 rounded mx-auto animate-shimmer" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
