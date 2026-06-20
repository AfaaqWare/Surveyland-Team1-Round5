import React from "react";
import AuthTemplate from "@/shared/components/template/AuthTemplate";
import ForgotPasswordForm from "@/modules/auth/components/template/ForgetForm";
export default function Page() {
  return (
    <AuthTemplate>
      <ForgotPasswordForm />
    </AuthTemplate>
  );
}
