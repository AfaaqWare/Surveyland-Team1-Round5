"use client";
import PublicTemplate from "@/components/template/PublicTemplate";
import CardGrid from "@/components/molecules/CardGrid";
import EducationSection from "@/components/organisms/education-section";
import LastCard from "@/components/molecules/LastCard";
import CardYara from "@/components/molecules/CardYara";
import Herosection1 from "@/modules/landing/components/Herosection1";
import CardsSection from "@/modules/landing/components/CardsSection";
import PricingSection from "@/components/molecules/PricingSection";
import GetUserForm from "@/modules/users/components/GetUserForm";
import DeleteUserForm from "@/modules/users/components/DeleteUserForm";
export default function Page() {
  return (
    <>
      <PublicTemplate>
        <DeleteUserForm id={4} />
        <GetUserForm id={4} />
        <Herosection1 />
        <CardsSection />
        <CardGrid />
        <EducationSection />
        <LastCard />
        <CardYara />
        <PricingSection />
      </PublicTemplate>
    </>
  );
}
