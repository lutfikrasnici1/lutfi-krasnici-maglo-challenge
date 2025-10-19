"use client";
import { EllipsisIcon } from "@/app/components/common/icons";
import type { BankCard } from "@/app/types/bank-card.type";
import { WalletCard } from "@/app/components/dashboard";

export const WalletCards = ({ cards }: { cards: BankCard[] }) => {
  return (
    <div className=" mx-auto">
      <div className="flex items-center mb-4">
        <h3 className="text-lg font-semibold text-gray-800">Wallet</h3>
        <EllipsisIcon className="ml-auto text-gray-600" />
      </div>

      <div className="relative">
        {cards.map((card, index) => (
          <div
            key={card.id}
            className=" inset-0 transition-all duration-500"
            style={{
              marginTop: index === 0 ? 0 : "-60px",
              zIndex: cards.length - index,
              transform: index === 0 ? "scale(1)" : `scale(0.90)`,
            }}
          >
            <WalletCard card={card} />
          </div>
        ))}
      </div>
    </div>
  );
};
