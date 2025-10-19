"use client";
import React, { useState } from "react";
import { WalletIcon, WalletPlusIcon } from "@/app/components/common/icons";
import { FinancialSummary } from "@/app/types/financial-summary.type";
import { SummaryCard } from "@/app/components/dashboard";

export const SummaryCards = ({
  totalBalance,
  totalExpense,
  totalSavings,
}: {
  totalBalance: FinancialSummary | undefined;
  totalExpense: FinancialSummary | undefined;
  totalSavings: FinancialSummary | undefined;
}) => {
  const [selectedCard, setSelectedCard] = useState(0);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-[25px]">
      <SummaryCard
        icon={WalletIcon}
        title="Total balance"
        value={totalBalance?.amount}
        currency={totalBalance?.currency}
        onClick={setSelectedCard.bind(null, 0)}
        isSelected={selectedCard === 0}
      />
      <SummaryCard
        icon={WalletIcon}
        title="Total spending"
        value={totalExpense?.amount}
        currency={totalExpense?.currency}
        onClick={setSelectedCard.bind(null, 1)}
        isSelected={selectedCard === 1}
      />
      <SummaryCard
        icon={WalletPlusIcon}
        title="Total saved"
        value={totalSavings?.amount}
        currency={totalSavings?.currency}
        onClick={setSelectedCard.bind(null, 2)}
        isSelected={selectedCard === 2}
      />
    </div>
  );
};
