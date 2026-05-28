import { MoonStar, SunMedium } from 'lucide-react';

const ThemeToggle = ({ theme, onToggle }) => {
  const isLight = theme === 'light';

  return (
    <button
      type="button"
      onClick={onToggle}
      className="icon-button"
      aria-label={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
      aria-pressed={isLight}
    >
      {isLight ? <MoonStar size={18} /> : <SunMedium size={18} />}
    </button>
  );
};

export default ThemeToggle;
