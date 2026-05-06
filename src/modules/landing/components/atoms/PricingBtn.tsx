import React, { Dispatch, SetStateAction } from "react";
type PricingBtnProps = {
  children: React.ReactNode;
  isActive: boolean;
  type: "month" | "year";
  setIsMonthly: Dispatch<SetStateAction<boolean>>;
};

export default function PricingBtn({
  children,
  isActive,
  type,
  setIsMonthly,
}: PricingBtnProps) {
  function clickHandler() {
    if (type === "month") {
      setIsMonthly(true);
    } else {
      setIsMonthly(false);
    }
  }
  return (
    <button
      className={`cursor-pointer px-9 py-3 rounded-full ${isActive ? "ds-bg-primary ds-text-white" : "ds-text-secondary ds-bg"}`}
      onClick={clickHandler}
    >
      {children}
    </button>
  );
}
