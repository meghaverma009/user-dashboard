export default function Pagination({ page, totalPages, total, pageSize, onPage }) {
  if (totalPages <= 1) return null;

  const start = (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, total);

  // Build page number list with ellipsis
  const pages = [];
  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || (i >= page - 1 && i <= page + 1)) {
      pages.push(i);
    } else if (pages[pages.length - 1] !== '...') {
      pages.push('...');
    }
  }

  return (
    <div className="pagination">
      <div className="pagination-info">
        Showing <strong>{start}–{end}</strong> of <strong>{total}</strong> users
      </div>
      <div className="pagination-controls">
        <button
          className="page-btn"
          onClick={() => onPage(page - 1)}
          disabled={page === 1}
        >‹</button>

        {pages.map((p, i) =>
          p === '...'
            ? <span key={`e${i}`} className="page-btn" style={{ background: 'none', border: 'none', cursor: 'default' }}>…</span>
            : <button
                key={p}
                className={`page-btn ${p === page ? 'active' : ''}`}
                onClick={() => onPage(p)}
              >{p}</button>
        )}

        <button
          className="page-btn"
          onClick={() => onPage(page + 1)}
          disabled={page === totalPages}
        >›</button>
      </div>
    </div>
  );
}
