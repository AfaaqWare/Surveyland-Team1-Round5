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
    valueKey: "aboutPage.secondSection.smallBox1.title",
    labelKey: "aboutPage.secondSection.smallBox1.text",
  },
  {
    id: 2,
    valueKey: "aboutPage.secondSection.smallBox2.title",
    labelKey: "aboutPage.secondSection.smallBox2.text",
  },
  {
    id: 3,
    valueKey: "aboutPage.secondSection.smallBox3.title",
    labelKey: "aboutPage.secondSection.smallBox3.text",
  },
];
