import React from 'react';
import styles from './header.module.css';

const Hearder = () => {
  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section className={styles.header}>
      <h1 className={styles.name}>
        Hello, <span className={styles.typedName}>Bathala Teja</span>
        <span className={styles.typingCursor} aria-hidden="true" />
      </h1>
      <p className={styles.role}>Software Engineer <span>| Coding Enthusiast</span></p>
      <div className={styles.buttons}>
        <button onClick={() => scrollTo('Projects')}>View projects</button>
        <button onClick={() => scrollTo('Contact')}>Contact me</button>
      </div>
    </section>
  );
};

export default Hearder;
