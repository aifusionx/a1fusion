import { useTheme } from '../context/ThemeContext';
import { useEffect } from 'react';

interface ThemeLogoProps {
  className?: string;
  alt?: string;
}

export default function ThemeLogo({ className = '', alt = 'AI Fusion Logo' }: ThemeLogoProps) {
  const { theme } = useTheme();

  const lightModeLogo = 'https://i.imgur.com/5rbAl8Y.png';
  const darkModeLogo = 'https://i.imgur.com/19EtByh.png';

  useEffect(() => {
    const img1 = new Image();
    const img2 = new Image();
    img1.src = lightModeLogo;
    img2.src = darkModeLogo;
  }, []);

  return (
    <img
      src={theme === 'dark' ? darkModeLogo : lightModeLogo}
      alt={alt}
      className={className}
    />
  );
}
