
import React from 'react';
import styles from './projects.module.css';
import {
  StarFilled, WechatWorkOutlined, FileImageOutlined, BorderOuterOutlined,
  UserOutlined, GithubFilled, ArrowRightOutlined,
} from '@ant-design/icons';

const technologies = [
  ['React.js', 'react/react-original.svg'],
  ['Java', 'java/java-original.svg'],
  ['Spring Boot', 'spring/spring-original.svg'],
  ['Gemini API', null],
  ['MySQL', 'mysql/mysql-original.svg'],
];

const features = [
  [WechatWorkOutlined, 'Resume analysis'],
  [FileImageOutlined, 'PDF & DOCX upload'],
  [BorderOuterOutlined, 'Responsive UI'],
  [UserOutlined, 'Career focused'],
];

export default function Projects() {
  return (
    <section className={styles.section} aria-labelledby="projects-heading">
      <h1 className={styles.sectionTitle} id="projects-heading">
        Featured Projects
      </h1>

      <article className={styles.projectCard}>
        <div className={styles.projectImage} aria-label="AI Resume Analyzer preview">
          <div className={styles.previewWindow}>
            <div className={styles.previewTop}>
              <span /><span /><span />
            </div>
            <div className={styles.previewContent}>
              <span className={styles.previewEyebrow}>RESUME INSIGHTS</span>
              <strong>Resume Match</strong>
              <div className={styles.scoreRing}>
                86<small>%</small>
              </div>
              <div className={styles.previewBars}>
                <i /><i /><i />
              </div>
            </div>
          </div>
          <span className={styles.imageLabel}>AI Resume Analyzer</span>
        </div>

        <div className={styles.projectInfo}>
          <div className={styles.badges}>
            <span className={styles.featureBadge}>
              <StarFilled /> Featured
            </span>
            <span className={styles.statusBadge}>Live</span>
          </div>

          <h2>AI Resume Analyzer</h2>

          <p className={styles.description}>
            A career-focused application that helps users evaluate their resumes
            against a job description, understand their match score, and identify
            areas where their resume can be improved.
          </p>

          <div className={styles.technologyList} aria-label="Technologies used">
            {technologies.map(([name, icon]) => (
              <span className={styles.technology} key={name}>
                {icon
                  ? <img
                      src={`https://cdn.jsdelivr.net/npm/devicon@2.15.1/icons/${icon}`}
                      alt=""
                      loading="lazy"
                    />
                  : <span className={styles.geminiMark}>✦</span>}
                {name}
              </span>
            ))}
          </div>

          <div className={styles.features}>
            {features.map(([Icon, label]) => (
              <span key={label}>
                <Icon /> {label}
              </span>
            ))}
          </div>

          <div className={styles.projectLinks}>
            <a
              href="https://github.com/bathalateja18"
              target="_blank"
              rel="noopener noreferrer"
            >
              <GithubFilled /> View GitHub
            </a>

            <a
              href="https://ai-resume-analyser-phi.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Live Demo <ArrowRightOutlined />
            </a>
          </div>
        </div>
      </article>
    </section>
  );
}
