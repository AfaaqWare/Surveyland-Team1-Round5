import useForgetpassword from "@/modules/auth/hooks/useForgetpassword";
import { useTranslations } from "next-intl";
import { useState } from "react";
import React from "react";

export default function ForgetPassword() {
    const t = useTranslations();
    const forgetpassword = useForgetpassword();
    
    const [email, setEmail] = useState("");

    return (
        <div>
            <h1>{t("auth.forget.title")}</h1>
            <h4>{t("auth.forget.text")}</h4>
            <form onSubmit={(e) => {
                e.preventDefault();
                forgetpassword.mutate({ email: email });
            }}>
               
                <input 
                    type="email" 
                    name="email" 
                    placeholder="Email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
                <button type="submit">{t("auth.forget.submitbutton")}</button>
            </form>
        </div>
    );
}