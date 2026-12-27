import React from 'react';
import styles from './technologies.module.css';

const groups = [
  { title: 'Frontend', items: [
    ['HTML', 'html5/html5-original.svg'], ['CSS', 'css3/css3-original.svg'],
    ['JavaScript', 'javascript/javascript-original.svg'], ['React.js', 'react/react-original.svg'],
  ]},
  { title: 'Backend', items: [
    ['Java', 'java/java-original.svg'], ['Spring Boot', 'spring/spring-original.svg'],
  ]},
  { title: 'Database', items: [
    ['MySQL', 'mysql/mysql-original.svg'], ['PostgreSQL', 'postgresql/postgresql-original.svg'],
  ]},
  { title: 'Tools', items: [
    ['Git', 'git/git-original.svg'], ['GitHub', 'github/github-original.svg'],
  ]},
];

const iconUrl = (path) => `https://cdn.jsdelivr.net/npm/devicon@2.15.1/icons/${path}`;

function TechnologyCard({ title, items }) {
  return (
    <article className={styles.categoryCard}>
      <h2 className={styles.categoryTitle}>{title}</h2>
      <div className={styles.technologyGrid}>
        {items.map(([name, icon]) => (
          <div className={styles.technologyItem} key={name}>
            <div className={styles.hexagon}>
              <img src={iconUrl(icon)} alt={`${name} logo`} loading="lazy" />
            </div>
            <span>{name}</span>
          </div>
        ))}
      </div>
    </article>
  );
}

export default function Technologies() {
  return (
    <section className={styles.section} aria-labelledby="technology-heading">
      <h1 className={styles.sectionTitle} id="technology-heading">Technologies I’ve Worked With</h1>
      <div className={styles.categoryGrid}>
        {groups.map((group) => <TechnologyCard key={group.title} {...group} />)}
      </div>
    </section>
  );
}
