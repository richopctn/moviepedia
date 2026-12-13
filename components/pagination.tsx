import Link from "next/link";
import { ChevronLeft, ChevronRight } from "./icons";

type QueryParams = Record<string, string | number | undefined>;

function pageWindow(current: number, total: number): Array<number | string> {
  const wanted = new Set<number>([1, total, current, current - 1, current + 1]);
  const pages = [...wanted]
    .filter((page) => page >= 1 && page <= total)
    .sort((a, b) => a - b);

  const result: Array<number | string> = [];
  let previous = 0;

  for (const page of pages) {
    if (page - previous > 1) result.push(`gap-${page}`);
    result.push(page);
    previous = page;
  }

  return result;
}

export function Pagination({
  page,
  totalPages,
  basePath,
  params = {},
}: {
  page: number;
  totalPages: number;
  basePath: string;
  params?: QueryParams;
}) {
  if (totalPages <= 1) return null;

  const hrefFor = (target: number) => {
    const search = new URLSearchParams();
    for (const [key, value] of Object.entries(params)) {
      if (value !== undefined && value !== "") search.set(key, String(value));
    }
    if (target > 1) search.set("page", String(target));
    else search.delete("page");
    const query = search.toString();
    return query ? `${basePath}?${query}` : basePath;
  };

  const safePage = Math.min(Math.max(1, page), totalPages);

  return (
    <nav className="pagination" aria-label="Navigasi halaman">
      {safePage > 1 ? (
        <Link className="page-button" href={hrefFor(safePage - 1)} rel="prev">
          <ChevronLeft size={16} /> Sebelumnya
        </Link>
      ) : (
        <span className="page-button is-disabled" aria-hidden="true">
          <ChevronLeft size={16} /> Sebelumnya
        </span>
      )}

      <div className="page-numbers">
        {pageWindow(safePage, totalPages).map((entry) =>
          typeof entry === "number" ? (
            <Link
              key={entry}
              href={hrefFor(entry)}
              className={`page-number ${entry === safePage ? "is-active" : ""}`}
              aria-current={entry === safePage ? "page" : undefined}
            >
              {entry}
            </Link>
          ) : (
            <span key={entry} className="page-gap">
              …
            </span>
          ),
        )}
      </div>

      {safePage < totalPages ? (
        <Link className="page-button" href={hrefFor(safePage + 1)} rel="next">
          Berikutnya <ChevronRight size={16} />
        </Link>
      ) : (
        <span className="page-button is-disabled" aria-hidden="true">
          Berikutnya <ChevronRight size={16} />
        </span>
      )}
    </nav>
  );
}
