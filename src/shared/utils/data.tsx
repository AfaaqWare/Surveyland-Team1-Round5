interface TradingActionType {
  id: number;
  valueKey: string;
  labelKey: string;
}

export const TradingActionData: TradingActionType[] = [
  {
    id: 1,
    valueKey: "TradingAction.smallBox1.value",
    labelKey: "TradingAction.smallBox1.label",
  },
  {
    id: 2,
    valueKey: "TradingAction.smallBox2.value",
    labelKey: "TradingAction.smallBox2.label",
  },
  {
    id: 3,
    valueKey: "TradingAction.smallBox3.value",
    labelKey: "TradingAction.smallBox3.label",
  },
];
