import Fourthfaqsbox from "@/modules/landing/components/Fourthfaqsbox";
import Secondfaqsbox1 from "@/modules/landing/components/Secondfaqsbox1";
import PublicTemplate from "@/shared/components/template/PublicTemplate";
import React from "react";

export default function Page() {
  return (
    <PublicTemplate>
      <Fourthfaqsbox />
      <Secondfaqsbox1/>
    </PublicTemplate>
  );
}
