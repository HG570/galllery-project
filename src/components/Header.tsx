import React from 'react';
import styles from './Header.module.css';

const Header: React.FC = () => (
  <header className={`text-center ${styles.header}`}>
    <h1>Projeto Galeria CN2</h1>
  </header>
);

export default Header;
