import React, { useState, useEffect, useRef } from 'react'
import style from './about.module.css'
const myPic = '/LinkidenPic.jpeg'
import { ArrowUpOutlined } from '@ant-design/icons'

const About = () => {
  const [isFixed, setIsFixed] = useState(false)
  const aboutRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => {
      if (aboutRef.current) {
        const rect = aboutRef.current.getBoundingClientRect()
        // Sticky trigger: when the top edge of About reaches the top of window
        if (rect.top <= 0) {
          setIsFixed(true)
        } else {
          setIsFixed(false)
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  return (
    <section ref={aboutRef} className={style.about}>
      <div className={style.aboutHead}>
        <h1>About Me</h1>
      </div>
      <aside className={style.aboutBody}>
        <div className={style.aboutpic}>
          <img src={myPic} alt="Profile" />
        </div>
        <div className={style.aboutData}>
           
<p>
  I am an aspiring <b>Java Developer</b> passionate about building efficient, scalable, and reliable backend applications. My technical foundation includes <b>Core Java, Spring Boot, Hibernate, MySQL, REST APIs, and React.js</b>.
  I continuously strengthen my problem-solving abilities through intensive practice in <b>Data Structures and Algorithms (DSA)</b> and <b>System Design</b> as part of my learning journey at <b>Scaler</b>, where I achieved 100% problem-solving progress.
  My practical development experience comes from my internship at <b>Mindeed Technologies</b>, where I worked on backend development, database schema design, MySQL indexing, and query optimization, contributing to a 15% improvement in application performance. I also worked on securing payment workflows through sensitive data masking, API request encryption, and HMAC signature verification.
  I enjoy solving challenging engineering problems and transforming technical concepts into practical software solutions.
</p>
        </div>
        <div className={style.dummy}></div>
      </aside>

      <footer className={style.aboutFooter}>
        <button 
          onClick={handleScrollToTop} 
          className={`${style.scroll_top} ${isFixed ? style.fixed_btn : ''}`}
        >
          <ArrowUpOutlined />
        </button>
      </footer>
    </section>
  )
}

export default About