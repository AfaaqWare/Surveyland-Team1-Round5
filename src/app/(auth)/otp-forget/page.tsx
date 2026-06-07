import React from "react";
import AuthTemplate from "@/shared/components/template/AuthTemplate";
import OTPForgetForm from "@/modules/auth/components/otp-forget-form";

export default function Page() {
  return (
    <AuthTemplate>
      <OTPForgetForm />
    </AuthTemplate>
  );
}
