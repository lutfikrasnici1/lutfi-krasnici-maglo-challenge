import React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  id,
  className = "",
  ...rest
}) => {
  const hasError = Boolean(error);

  return (
    <div className="flex flex-col">
      {label && (
        <label
          htmlFor={id}
          className="pr-2.5 py-2.5 text-sm font-medium text-1 leading-none"
        >
          {label}
        </label>
      )}

      <input
        id={id}
        aria-invalid={hasError}
        aria-describedby={hasError ? `${id}-error` : undefined}
        className={`
          w-full rounded-[10px] border px-5 py-4 text-sm font-medium 
          text-1 placeholder:text-3 outline-none transition-colors
          focus:border-gray-500  focus:ring-gray-200
          ${hasError ? "border-red-700 focus:ring-red-200" : "border-gray-300"}
          ${className}
        `}
        {...rest}
      />

      <p
        id={`${id}-error`}
        role={hasError ? "alert" : undefined}
        className={` text-sm font-medium text-red-700 transition-opacity ${
          hasError ? "opacity-100 mt-1" : "opacity-0"
        }`}
      >
        {error}
      </p>
    </div>
  );
};
