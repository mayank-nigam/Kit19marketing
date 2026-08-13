export default function Pagination({ start = 1, end = 20, total = 0 }) {
  return (
    <div
      style={{
        padding: '10px 16px',
        fontSize: '13px',
        color: '#666',
        borderTop: '1px solid #e5e7eb',
        background: '#fafafa',
      }}
    >
      Showing {start} to {end > total ? total : end} of {total} entries
    </div>
  );
}
