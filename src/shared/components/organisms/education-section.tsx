import Card from "@/components/molecules/Card";
import { educationRowData } from "@/shared/utils/data";

export default function EducationSection() {
  return (
    <section>
      {/* header component goes here */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 mt-15">
        {educationRowData.map((item) => (
          <Card
            key={item.id}
            title={item.title}
            text={item.text}
            image={item.image}
          />
        ))}
      </div>
    </section>
  );
}
