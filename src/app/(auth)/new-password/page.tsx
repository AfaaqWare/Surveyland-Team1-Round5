import NewPasswordFom from "@/modules/auth/components/NewPasswordFom";
import AuthTemplate from "@/shared/components/template/AuthTemplate";

export default function page() {
  return (
    <AuthTemplate>
      <NewPasswordFom />
    </AuthTemplate>
  );
}
