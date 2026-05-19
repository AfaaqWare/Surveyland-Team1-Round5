import React from "react";
import TopBar from "@/modules/auth/components/organisms/TopBar";

export default function AuthTemplate({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="ds-bg h-screen">
      <TopBar />
      {children}
    </div>
  );
}
