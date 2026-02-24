export default function Pagination({ pagination, onPageChange }) {
  const { page, pages, total } = pagination;
  if (pages <= 1) return null;

  const getPageNumbers = () => {
    const nums = [];
    const maxVisible = 5;
    let start = Math.max(1, page - Math.floor(maxVisible / 2));
    let end = Math.min(pages, start + maxVisible - 1);
    if (end - start + 1 < maxVisible) {
      start = Math.max(1, end - maxVisible + 1);
    }
    for (let i = start; i <= end; i++) nums.push(i);
    return nums;
  };

  return (
    <div className="flex items-center justify-between mt-6 pt-4 border-t border-linen-border">
      <p className="text-xs text-ink-muted font-mono">
        Page <span className="text-ink-soft">{page}</span> of{' '}
        <span className="text-ink-soft">{pages}</span>
        <span className="mx-2 text-linen-dark">·</span>
        <span className="text-ink-soft">{total}</span> records
      </p>

      <div className="flex items-center gap-1">
        <button
          onClick={() => onPageChange(page - 1)}
          disabled={page === 1}
          className="px-3 py-1.5 text-xs font-medium rounded-xl border border-linen-border text-ink-muted hover:text-ink hover:border-sand disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200"
        >
          ← Prev
        </button>

        {getPageNumbers().map((num) => (
          <button
            key={num}
            onClick={() => onPageChange(num)}
            className={`w-8 h-8 text-xs font-mono font-medium rounded-xl transition-all duration-200 ${
              num === page
                ? 'bg-terra text-white shadow-sm'
                : 'text-ink-muted hover:text-ink hover:bg-linen-warm'
            }`}
          >
            {num}
          </button>
        ))}

        <button
          onClick={() => onPageChange(page + 1)}
          disabled={page === pages}
          className="px-3 py-1.5 text-xs font-medium rounded-xl border border-linen-border text-ink-muted hover:text-ink hover:border-sand disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200"
        >
          Next →
        </button>
      </div>
    </div>
  );
}
