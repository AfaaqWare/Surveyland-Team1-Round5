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

export const sectionHowData = [
  {
    title: "box.title1",
    description: "box.description1",
  },
  {
    title: "box.title2",
    description: "box.description2",
  },
  {
    title: "box.title3",
    description: "box.description3",
  },
];
