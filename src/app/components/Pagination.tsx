import Link from "next/link";

interface PaginationProps {
  totalPages: number;
  currentPage: number;
}

const Pagination: React.FC<PaginationProps> = ({ totalPages, currentPage }) => {
  const pagesToShow = 8;
  const pages = Array.from(
    { length: Math.min(totalPages, pagesToShow) },
    (_, i) => i + 1
  );

  if (totalPages <= 1) return null;

  const prevPage = currentPage - 1;
  const nextPage = currentPage + 1;

  return (
    <nav
      aria-label="Paginação de postagens"
      className="flex justify-center items-center space-x-2 mt-8"
    >
      <Link
        href={`/?page=${prevPage}`}
        aria-disabled={currentPage === 1}
        className={`px-3 py-2 text-sm rounded border transition duration-150 ${
          currentPage === 1
            ? "bg-gray-200 text-gray-400 border-gray-200 cursor-not-allowed"
            : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
        }`}
      >
        ← Anterior
      </Link>
      {pages.map((page) => (
        <Link
          key={page}
          href={`/?page=${page}`}
          className={`w-10 h-10 flex items-center justify-center border rounded font-medium transition duration-150 ${
            page === currentPage
              ? "bg-gray-800 text-white border-gray-800"
              : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
          }`}
          aria-current={page === currentPage ? "page" : undefined}
        >
          {page}
        </Link>
      ))}
      <Link
        href={`/?page=${nextPage}`}
        aria-disabled={currentPage === totalPages}
        className={`px-3 py-2 text-sm rounded border transition duration-150 ${
          currentPage === totalPages
            ? "bg-gray-200 text-gray-400 border-gray-200 cursor-not-allowed"
            : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
        }`}
      >
        Próximo →
      </Link>
    </nav>
  );
};

export default Pagination;
