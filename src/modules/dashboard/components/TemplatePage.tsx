import DashboardHeader from "./organisms/DashboardHeader";
import StatusRow from "./organisms/StatusRow";

export default function DashboardPageTemplate() {
  return (
    <div className="flex flex-col gap-6 p-6 ">
      <DashboardHeader />
      <StatusRow />
    </div>
  );
}
