import LeadershipCard from "../molecules/leadership-card";
import { leadershipData } from "@/shared/utils/data";

export default function LeadershipSection() {
  return (
    <section>
      <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7">
        {leadershipData.map((obj) => (
          <li key={obj.id}>
            <LeadershipCard data={obj} />
          </li>
        ))}
      </ul>
    </section>
  );
}
