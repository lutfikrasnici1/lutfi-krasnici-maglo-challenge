import React from "react";

type Props = React.HTMLProps<HTMLSpanElement>;

export const Spinner: React.FC<Props> = ({ className, ...rest }) => {
  return (
    <span
      className={`absolute  inline-block h-5 w-5 animate-spin rounded-full border-2 border-[2px] border-t-transparent ${className}`}
      {...rest}
    />
  );
};
