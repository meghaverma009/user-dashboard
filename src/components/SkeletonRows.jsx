export default function SkeletonRows({ count = 10 }) {
  return Array.from({ length: count }).map((_, i) => (
    <tr key={i} className="skeleton-row">
      <td>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div className="skeleton skeleton-avatar" />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            <div className="skeleton skeleton-text" style={{ width: 120 }} />
            <div className="skeleton skeleton-text" style={{ width: 160 }} />
          </div>
        </div>
      </td>
      <td><div className="skeleton skeleton-text" style={{ width: 80 }} /></td>
      <td><div className="skeleton skeleton-text" style={{ width: 100 }} /></td>
      <td><div className="skeleton skeleton-text" style={{ width: 90 }} /></td>
      <td><div className="skeleton skeleton-text" style={{ width: 60 }} /></td>
      <td><div className="skeleton skeleton-text" style={{ width: 70 }} /></td>
      <td>
        <div style={{ display: 'flex', gap: '0.4rem' }}>
          {[1,2,3].map(j => <div key={j} className="skeleton" style={{ width: 30, height: 30, borderRadius: 6 }} />)}
        </div>
      </td>
    </tr>
  ));
}
