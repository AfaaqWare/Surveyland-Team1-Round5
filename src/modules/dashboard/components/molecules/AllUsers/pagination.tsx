interface UsersPaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function UsersPagination({
  currentPage,
  totalPages,
  onPageChange,
}: UsersPaginationProps) {
  return (
    <div className="flex items-center justify-end gap-2 mt-10">
      <button
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
        className="border rounded px-3 py-1"
      >
        {"<"}
      </button>

      <button className="border rounded px-3 py-1 ds-bg">{currentPage}</button>

      <button
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        className="border rounded px-3 py-1"
      >
        {">"}
      </button>
    </div>
  );
}
