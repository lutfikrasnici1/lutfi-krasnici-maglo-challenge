import Currency from "currency.js";
import React from "react";

type Props = {
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
  title: string;
  value?: number;
  currency?: string;
  onClick: () => void;
  isSelected: boolean;
};

export const SummaryCard = ({
  icon,
  title,
  value,
  onClick,
  isSelected,
  currency,
}: Props) => {
  const Icon = icon;

  return (
    <div
      className={`py-6 px-5 rounded-[10px] flex flex-row  gap-x-[15px] cursor-pointer transition-all ${
        isSelected ? "bg-darkish" : "bg-gray-2"
      }`}
      onClick={onClick}
    >
      <div
        className={` rounded-full min-w-[42px] min-h-[42px] max-w-[42px] max-h-[42px] flex flex-row justify-center items-center transition-all ${
          isSelected ? "bg-[#4E5257]" : "bg-[#EBE8E8]"
        }`}
      >
        <Icon className={`${isSelected ? "text-primary" : ""} w-5 h-5`} />
      </div>

      <div className="flex flex-col">
        <h3 className="text-sm leading-[100%] text-2 mb-2.5">{title}</h3>
        <h2
          className={`text-lg leading-[100%]  font-bold transition-all text-ellipsis ${
            isSelected ? "text-white" : "text-1"
          }`}
        >
          {Currency(value ?? 0, {
            symbol: currency === "TRY" ? "₺" : currency,
          }).format({})}
        </h2>
      </div>
    </div>
  );
};
