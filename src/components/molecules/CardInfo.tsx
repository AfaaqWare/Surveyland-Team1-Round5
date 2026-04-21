import Title from "@/components/atoms/Title";
import TextLink from "@/components/atoms/TextLink";

interface Props {
  /** number or text to show after the word "Title" */
  index: string | number;
  /** first piece of information (rendered in secondary color) */
  part1: string;
  /** second piece of information (rendered in primary color) */
  part2: string;
  /** optional destination for the "View All" link */
  href?: string;
}

export default function CardInfo({
  index,
  part1,
  part2,
  href = "#",
}: Props) {
  return (
    <div className="flex justify-between items-center">
      <div className="flex items-center gap-2">
        <Title size="md" className="p-0">
          {index}:
        </Title>

        {/* use Title atom for both parts; secondary color uses "gray" variant */}
        <Title size="md" variant="alt" className="p-0">
          {part1}
        </Title>
        {/* primary color is the default "black" variant of Title */}
        <Title size="md" variant="alt" className="p-0">
          {part2}
        </Title>
      </div>

      <TextLink href={href}>
        View All
      </TextLink>
    </div>
  );
}
