import Button from "../atoms/Button";
interface Props {
  textB1: string;
  textB2: string;
}
const CTAButtons = ({ textB1, textB2 }: Props) => {
  return (
    <div className="flex gap-4 flex-col sm:flex-row items-stretch sm:items-start w-full">
      <Button
        className="h-10 w-full sm:w-auto sm:px-8 font-bold rounded-xl transition-all duration-300 hover:shadow-[var(--shadow-lg)] active:scale-95"
        size="md"
        variant="primary">
        {textB1}
      </Button>
      <Button
        className="h-10 w-full sm:w-auto sm:px-8 font-bold rounded-xl transition-all duration-300 hover:bg-[var(--color-primary-200)] active:scale-95"
        size="md"
        variant="outline1">
        {textB2}
      </Button>
    </div>
  );
};

export default CTAButtons;
