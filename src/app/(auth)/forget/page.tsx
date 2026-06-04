import React from "react";
import AuthTemplate from "@/modules/auth/components/template/AuthTemplate";
import ForgotPasswordForm from "@/modules/auth/components/template/ForgetForm";
export default function Page() {
  return (
    <AuthTemplate>
      <ForgotPasswordForm />
    </AuthTemplate>
  );
}
