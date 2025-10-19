import React from "react";
import { Spinner } from "./spinner";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  loading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  loading = false,
  disabled,
  className = "",
  type = "button",
  ...rest
}) => {
  const isDisabled = disabled || loading;

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading}
      aria-disabled={isDisabled}
      className={`
        cursor-pointer relative flex items-center justify-center gap-2 
        rounded-[10px] py-3.5 px-5 font-semibold text-foreground 
        bg-primary hover:bg-primary/80 active:scale-[0.98]
        transition-all duration-150 ease-in-out 
        disabled:cursor-not-allowed disabled:opacity-80 
        ${loading ? "cursor-wait" : ""}
        ${className}
      `}
      {...rest}
    >
      {loading && <Spinner className="left-1/2 -translate-x-1/2" />}
      <span
        className={`${
          loading ? "opacity-0" : "opacity-100"
        } text-3 font-semibold`}
      >
        {children}
      </span>
    </button>
  );
};
