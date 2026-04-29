const colorMap = {
  admin: 'badge-purple',
  moderator: 'badge-yellow',
  user: 'badge-green',
  male: 'badge-purple',
  female: 'badge-red',
};

export default function Badge({ label }) {
  const cls = colorMap[label?.toLowerCase()] || 'badge-gray';
  return (
    <span className={`badge ${cls}`}>
      {label}
    </span>
  );
}
