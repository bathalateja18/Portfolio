import React, { useState } from 'react';
import { MoonFilled, SunFilled, MenuOutlined, CloseOutlined } from '@ant-design/icons';
import styles from './navbar.module.css';
import { useTheme } from '../ContextApi';

const navigation = [
  ['About', 'About'],
  ['Skills', 'Technologies'],
  ['Experience', 'prefossionExperience'],
  ['Projects', 'Projects'],
  ['Resume', 'Resume'],
  ['Contact', 'Contact'],
];

export default function NavBar() {
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleScroll = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setMenuOpen(false);
  };

  return (
    <header className={styles.nav} id="site-navigation">
      <button className={styles.logo} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top">
        <span>[</span><strong>BT</strong><span>]</span>
      </button>

      <nav className={`${styles.links} ${menuOpen ? styles.open : ''}`} aria-label="Main navigation">
        {navigation.map(([label, id]) => (
          <button key={id} onClick={() => handleScroll(id)}>{label}</button>
        ))}
      </nav>

      <div className={styles.actions}>
        <button className={styles.themeToggle} onClick={toggleTheme} aria-label="Toggle color theme">
          {theme === 'light' ? <SunFilled /> : <MoonFilled />}
        </button>
        <button
          className={styles.menuToggle}
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <CloseOutlined /> : <MenuOutlined />}
        </button>
      </div>
    </header>
  );
}
