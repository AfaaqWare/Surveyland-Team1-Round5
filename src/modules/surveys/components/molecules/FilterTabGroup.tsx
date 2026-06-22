import FilterTab from "../atoms/FilterTab";

interface FilterTabGroupProps {
  activeFilter: string;
  onFilterChange: (filter: string) => void;
}
export default function FilterTabGroup({
  activeFilter,
  onFilterChange,
}: FilterTabGroupProps) {
  const filters = ["All", "Draft", "Published", "Closed"];
  return (
    <div className="flex items-center gap-2">
      {filters.map((filter) => (
        <FilterTab
          key={filter}
          label={filter}
          isActive={filter === activeFilter}
          onClick={() => onFilterChange(filter)}
        />
      ))}
    </div>
  );
}
