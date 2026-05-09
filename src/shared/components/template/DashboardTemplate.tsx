import { ReactNode } from "react";
import Navbar from "../organisms/Navbar";
import SideBar from "../organisms/SideBar";
interface Props {
  children: ReactNode;
}
export default function DashboardTemplate({ children }: Props) {
  return (
    <div>
      <Navbar />
      {children}
      <SideBar />
    </div>
  );
}
