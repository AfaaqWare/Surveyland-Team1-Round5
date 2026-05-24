"use client";
import { TokenService } from "@/services/tokenService";
import DashboardNavbar from "../organisms/DashboardNavbar";
import Navbar from "../organisms/Navbar";
import FooterSection from "../organisms/FooterSection";

interface Props {
  children: React.ReactNode;
}
export default function PublicTemplate({ children }: Props) {
  const isLoggedIn = TokenService.hasToken();
  return (
    <div>
      {isLoggedIn ? <DashboardNavbar /> : <Navbar />}
      <main className="ds-container">{children}</main>
      <FooterSection />
    </div>
  );
}
