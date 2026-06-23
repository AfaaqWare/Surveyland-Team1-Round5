import SearchInput from "../atoms/SearchInput";
import FilterTabGroup from "./FilterTabGroup";
import SortDropdown from "../atoms/SortDropdown";

interface SurveysBarProps {
  activeFilter: string;
  onFilterChange: (filter: string) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  sortOrder: string;
  onSortChange: (value: string) => void;
}
export default function SurveysBar({
  activeFilter,
  onFilterChange,
  searchQuery,
  onSearchChange,
  sortOrder,
  onSortChange,
}: SurveysBarProps) {
  return (
    <div className="flex items-center justify-between">
      <FilterTabGroup
        activeFilter={activeFilter}
        onFilterChange={onFilterChange}
      />
      <div className="flex items-center gap-3">
        <SearchInput
          value={searchQuery}
          onChange={onSearchChange}
          placeholder="Search Surveys"
        />
        <SortDropdown value={sortOrder} onChange={onSortChange} />
      </div>
    </div>
  );
}