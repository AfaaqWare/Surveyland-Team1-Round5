import TradingAction from "@/shared/components/organisms/TradingAction";
import PublicTemplate from "@/shared/components/template/PublicTemplate";
import { SmallBox } from "@/shared/components/molecules/SmallBox";

export default function page() {
  return (
    <PublicTemplate>
      <TradingAction />
      <TradingAction />

      <SmallBox
        value="$45,345,654"
        label="All Time Trade Value"
        className="mt-10"
      />
    </PublicTemplate>
  );
}
