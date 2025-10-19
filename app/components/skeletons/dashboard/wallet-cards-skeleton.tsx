import { EllipsisIcon } from "../../common/icons";
import { WalletCardSkeleton } from "@/app/components/skeletons/dashboard";

const WalletCardsSkeleton = ({ count = 2 }: { count?: number }) => {
  const cards = Array.from({ length: count }, (_, i) => ({
    id: i,
    isDark: i % 2 === 0,
  }));

  return (
    <div className="mx-auto">
      <div className="flex items-center mb-4">
        <h3 className="text-lg font-semibold text-1">Wallet</h3>
        <EllipsisIcon className="ml-auto text-2" />
      </div>

      <div className="relative">
        {cards.map((card, index) => (
          <div
            key={card.id}
            className="inset-0 transition-all duration-500"
            style={{
              marginTop: index === 0 ? 0 : "-60px",
              zIndex: cards.length - index,
              transform: index === 0 ? "scale(1)" : `scale(0.90)`,
            }}
          >
            <WalletCardSkeleton isDark={card.isDark} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default WalletCardsSkeleton;
