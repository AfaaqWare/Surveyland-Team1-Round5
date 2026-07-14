import Button from "../atoms/Button";
interface Props {
  textB1: string;
  textB2: string;
}
const CTAButtons = ({ textB1, textB2 }: Props) => {
  return (
    <div className="flex gap-4 flex-col lg:flex-row items-start">
      <Button
        className="h-10 w-50 font-bold rounded-xl "
        size="md"
        variant="primary"
      >
        {textB1}
      </Button>
      <Button
        className="h-10 w-50 font-bold rounded-xl"
        size="md"
        variant="outline1"
      >
        {textB2}
      </Button>
    </div>
  );
};

export default CTAButtons;
