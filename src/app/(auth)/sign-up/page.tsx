import AuthTemplate from "@/modules/auth/components/template/AuthTemplate";
import SignupForm from "@/modules/auth/components/organisms/SignupForm";
import React from "react";

export default function page() {
  return (
    <AuthTemplate>
      <SignupForm />
    </AuthTemplate>
  );
}
