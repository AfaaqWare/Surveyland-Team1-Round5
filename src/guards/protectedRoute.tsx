"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { TokenService } from "@/services/tokenService";

export default function ProtectedRoute({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const token = TokenService.getToken();

  useEffect(() => {
    if (!token) {
      router.replace("/sign-in");
    }
  }, [token, router]);

  if (!token) return null;

  return <>{children}</>;
}
