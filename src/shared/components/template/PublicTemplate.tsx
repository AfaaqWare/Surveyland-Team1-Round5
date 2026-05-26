import FooterSection from "../organisms/FooterSection";

interface Props {
  children: React.ReactNode;
}
export default function PublicTemplate({ children }: Props) {
  return (
    <div>
      <main className="ds-container">{children}</main>
      <FooterSection />
    </div>
  );
}
