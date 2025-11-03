import React from 'react';
import aboutImg from '../assets/img/perfil.jpg';
import { Link } from 'react-router-dom';

function About() {
  return (
    <section className="about section" id="about">
      <header className="back-about">
        <div className="overlay">
          <h1 className="hero-title">About Me</h1>
          <p className="hero-subtitle">
            I craft modern, responsive websites with clean design and meaningful user experiences.
          </p>
          <Link to="/contact" className="hero-btn">Get in Touch</Link>
        </div>
      </header>

      <div className="about__container bd-grid">
        <div className="about__img">
          <img src={aboutImg} alt="Aziz Ahmad" className="imgabout" />
        </div>
        <div className="about-card">
          <h2 className="about__subtitle">I'm Aziz Ahmad</h2>
          <p className="about__text">
            I'm a passionate web developer from Afghanistan, dedicated to building elegant and functional digital experiences. With a strong foundation in computer science and a deep interest in design, I specialize in creating websites that are both visually appealing and technically robust.
            <br />
            My journey began with curiosity and grew into a commitment to continuous learning and innovation. I work with technologies like HTML, CSS, JavaScript, React, and Python, and I’m always exploring new tools to stay ahead in the fast-evolving tech world.
            <br />
            Beyond coding, I care deeply about education, inclusion, and empowering others through technology. Whether solving complex problems or collaborating on creative projects, I bring precision, empathy, and a global mindset to everything I do.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;
