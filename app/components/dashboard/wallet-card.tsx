import { ChipIcon, ContactlessIcon } from "@/app/components/common/icons";
import { BankCard } from "@/app/types/bank-card.type";

export const WalletCard = ({ card }: { card: BankCard }) => {
  const isDark =
    card.color.toLowerCase() === "#000000" || card.color === "#2a2a2a";

  return (
    <div
      className={`relative w-full h-56 rounded-3xl p-6 flex flex-col justify-between shadow-xl transition-all duration-300`}
      style={{
        background: isDark
          ? `linear-gradient(104.3deg, #4A4A49 2.66%, #20201F 90.57%)`
          : `linear-gradient(180deg, rgba(255, 255, 255, 0.4) 0%, rgba(255, 255, 255, 0.1) 100%)`,
        color: isDark ? "white" : "black",
        backdropFilter: isDark ? "" : `blur(10px)`,
      }}
    >
      <div className="flex flex-row items-center gap-x-2">
        <h3
          className={`text-xl font-bold tracking-tight`}
          style={{
            color: "#ffffff",
          }}
        >
          {card.bank.split("|")[0].trim()}
        </h3>
        <div
          className="w-[1px] h-[20px]"
          style={{
            background: isDark ? "#626261" : "#ffffff",
          }}
        ></div>
        <p
          className={`text-sm `}
          style={{
            color: isDark ? "#626261" : "#ffffff",
          }}
        >
          {card.bank.split("|")[1]?.trim()}
        </p>
      </div>

      <div className="flex items-center gap-3">
        <ChipIcon className="w-9 h-9" />
        <ContactlessIcon
          className={` w-9 h-9 ml-auto`}
          style={{
            color: `rgba(54, 59, 65, 1)`,
          }}
        />
      </div>

      <div>
        <p
          className={`text-2xl font-mono tracking-tighter mb-2  font-semibold`}
          style={{
            color: isDark ? "#FFFFFF" : "#1B212D",
            marginBottom: isDark ? "40px" : 0,
          }}
        >
          {card.cardNumber}
        </p>
        <div className="flex items-end justify-between">
          {!isDark && (
            <p
              className={`text-sm `}
              style={{
                color: isDark ? "#FFFFFF" : "#1B212D",
              }}
            >
              {String(card.expiryMonth).padStart(2, "0")}/
              {String(card.expiryYear).slice(-2)}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
