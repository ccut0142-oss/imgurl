import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { Sun, Moon, Image as ImageIcon } from 'lucide-react';

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="glass sticky-nav">
      <div className="nav-content">
        <div className="logo">
          <ImageIcon className="icon-primary" />
          <span className="logo-text">ImgVault</span>
        </div>
        <button onClick={toggleTheme} className="theme-toggle">
          {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
        </button>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .sticky-nav {
          position: sticky;
          top: 1rem;
          z-index: 100;
          margin-bottom: 2rem;
          padding: 0.75rem 1.5rem;
          border-radius: var(--border-radius-lg);
        }
        .nav-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .logo {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-weight: 700;
          font-size: 1.25rem;
          color: var(--text-primary);
        }
        .icon-primary {
          color: #6366f1;
        }
        .logo-text {
          letter-spacing: -0.5px;
        }
        .theme-toggle {
          background: var(--surface-elevated);
          border: 1px solid var(--border-color);
          color: var(--text-primary);
          padding: 0.5rem;
          border-radius: 10px;
          cursor: pointer;
          transition: all 0.2s ease;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .theme-toggle:hover {
          background: var(--bg-color);
          transform: translateY(-2px);
        }
      `}} />
    </nav>
  );
};

export default Navbar;
