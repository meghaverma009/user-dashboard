import { useState } from 'react';

export default function Avatar({ src, name, size = 36 }) {
  const [err, setErr] = useState(false);

  const initials = name
    ? name.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase()
    : '?';

  if (!src || err) {
    return (
      <div
        className="avatar-fallback"
        style={{ width: size, height: size, fontSize: size * 0.33 }}
      >
        {initials}
      </div>
    );
  }

  return (
    <img
      className="avatar"
      src={src}
      alt={name}
      style={{ width: size, height: size }}
      onError={() => setErr(true)}
    />
  );
}
