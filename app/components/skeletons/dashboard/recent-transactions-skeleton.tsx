export function RecentTransactionsSkeleton() {
  return (
    <div className="rounded-2xl bg-white py-5 px-6 border border-gray-3">
      <div className="flex items-center justify-between mb-6">
        <div className="h-7 w-40 bg-gray-2 rounded animate-shimmer" />
        <div className="h-5 w-20 bg-gray-2 rounded animate-shimmer" />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr>
              <th className="text-xs font-semibold text-2 uppercase tracking-wider text-left pb-5">
                <div className="h-4 w-32 bg-gray-2 rounded animate-shimmer" />
              </th>
              <th className="text-xs font-semibold text-2 uppercase tracking-wider text-center pb-5 hidden md:table-cell">
                <div className="h-4 w-16 bg-gray-2 rounded animate-shimmer mx-auto" />
              </th>
              <th className="text-xs font-semibold text-2 uppercase tracking-wider text-center pb-5 hidden md:table-cell">
                <div className="h-4 w-20 bg-gray-2 rounded animate-shimmer mx-auto" />
              </th>
              <th className="text-xs font-semibold text-2 uppercase tracking-wider text-center pb-5">
                <div className="h-4 w-16 bg-gray-2 rounded animate-shimmer mx-auto" />
              </th>
            </tr>
          </thead>
          <tbody>
            {[...Array(5)].map((_, index) => (
              <tr key={index} className="border-b border-gray-3 last:border-0">
                <td className="py-4">
                  <div className="flex flex-row">
                    <div className="w-10 h-10 rounded-lg bg-gray-2 mr-4 animate-shimmer" />
                    <div className="flex-1">
                      <div className="h-5 w-32 bg-gray-2 rounded mb-2 animate-shimmer" />
                      <div className="h-4 w-24 bg-gray-2 rounded animate-shimmer" />
                    </div>
                  </div>
                </td>
                <td className="py-4">
                  <div className="h-5 w-20 bg-gray-2 rounded animate-shimmer mx-auto" />
                </td>
                <td className="py-4 hidden md:table-cell">
                  <div className="h-5 w-24 bg-gray-2 rounded animate-shimmer mx-auto" />
                </td>
                <td className="py-4 hidden md:table-cell">
                  <div className="h-5 w-28 bg-gray-2 rounded animate-shimmer mx-auto" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
