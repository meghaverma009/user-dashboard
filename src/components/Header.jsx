import { useTheme } from '../context/ThemeContext';

export default function Header() {
  const { theme, toggle } = useTheme();

  return (
    <header className="header">
      <div className="header-logo">
        <div className="header-logo-icon">👤</div>
        UserHub
      </div>
      <div className="header-actions">
        <button className="theme-toggle" onClick={toggle} title="Toggle theme">
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>
      </div>
    </header>
  );
}
