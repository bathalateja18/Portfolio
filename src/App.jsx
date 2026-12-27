import React, { useEffect } from 'react';
import './App.css';
import NavBar from './nav_bar/NavBar';
import Hearder from './header/Hearder';
import About from './about/About';
import Technologies from './Tech/Technologies';
import PrefessionalExperience from './prof_Experience/ProfessionalExperience';
import Projects from './projects/Projects';
import Resume from './Res/Resume';
import Contact from './contact/Contact';
import Footer from './footer/Footer';

export default function App() {
  useEffect(() => {
    document.title = 'Bathala Teja - Portfolio';
  }, []);

  return (
    <main id="main">
      <div id="NavBar"><NavBar /></div>
      <div id="Hearder"><Hearder /></div>
      <div id="About"><About /></div>
      <div id="Technologies"><Technologies /></div>
      <div id="prefossionExperience"><PrefessionalExperience /></div>
      <div id="Projects"><Projects /></div>
      <div id="Resume"><Resume /></div>
      <div id="Contact"><Contact /></div>
      <div id="Footer"><Footer /></div>
    </main>
  );
}
