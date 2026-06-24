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
    <div className="flex items-center gap-2 border-2 border-gray-200 ds-bg rounded-lg p-1">
      {filters.map((filter, index) => (
        <div key={filter} className="flex items-center">
          {index !== 0 && (
            <div
              className={`w-px h-4 bg-gray-200 transition-opacity duration-200 ${
                filter === activeFilter || filters[index - 1] === activeFilter
                  ? "opacity-0"
                  : "opacity-100"
              }`}
            />
          )}
          <FilterTab
            key={filter}
            label={filter}
            isActive={filter === activeFilter}
            onClick={() => onFilterChange(filter)}
          />
        </div>
      ))}
    </div>
  );
}
