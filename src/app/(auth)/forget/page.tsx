import React from "react";
import AuthTemplate from "@/modules/auth/components/template/AuthTemplate";
import ForgetPassword from "@/modules/auth/components/template/ForgetPassword";

export default function Page() {
  return <AuthTemplate>
<ForgetPassword/>
    <ForgotPasswordForm />
  </AuthTemplate>;
}
