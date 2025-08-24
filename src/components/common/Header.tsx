import React from 'react';
import './Header.css';

const Header: React.FC = () => {
  return (
    <header className="header">
      <nav className="header-nav">
        <ul className="header-menu">
          <li className="header-item">
            <a href="#" className="header-link">Elemento 1</a>
          </li>
          <li className="header-item">
            <a href="#" className="header-link">Elemento 2</a>
          </li>
          <li className="header-item">
            <a href="#" className="header-link">Elemento 3</a>
          </li>
          <li className="header-item">
            <a href="#" className="header-link">Elemento 4</a>
          </li>
          <li className="header-item">
            <a href="#" className="header-link">Elemento 5</a>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header; 