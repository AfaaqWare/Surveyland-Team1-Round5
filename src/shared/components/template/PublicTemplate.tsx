import Navbar from "../organisms/Navbar";
import FooterSection from "../organisms/FooterSection";

interface Props {
  children: React.ReactNode;
}
export default function PublicTemplate({ children }: Props) {
  return (
    <div>
      <Navbar />
      <main className="ds-container">{children}</main>
      {/* <Footer /> */}
      <FooterSection />
    </div>
  );
}
