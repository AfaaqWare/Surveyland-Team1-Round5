"use client";
import { TokenService } from "@/services/tokenService";
import DashboardNavbar from "./DashboardNavbar";
import Navbar from "./Navbar";
import { usePathname } from "next/navigation";

export default function ConditionalNavbar() {
  const pathname = usePathname();
  const isLoggedIn = TokenService.hasToken();

  if (pathname.startsWith("/dashboard")) return null;

  return isLoggedIn ? <DashboardNavbar /> : <Navbar />;
}
