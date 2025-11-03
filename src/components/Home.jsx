import React from "react";
import perfil from "../assets/img/images.png";
import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="home bd-grid" id="home">
      {/* Hero Header Section */}
      <header className="back-home">
        <div className="overlay">
          <h1 className="hero-title">Welcome to My Portfolio</h1>
          <p className="hero-subtitle">
            I design and build modern websites that connect ideas to the digital world.
          </p>
          <Link to="/contact" className="hero-btn">Get in Touch</Link>
        </div>
      </header>

      {/* Personal Intro Section */}
      <div className="home__data">
        <h4 className="home__title">
          Hi,<br />
          I'm <span className="home__title-color">Aziz Ahmad</span><br />
          Web Designer & <br /> Developer
        </h4>
        <Link to="/contact" className="button">Contact</Link>
      </div>

      {/* Social Links */}
      <div className="home__social">
        <a href="https://www.linkedin.com/in/azizahmadhussaini" target="_blank" rel="noopener noreferrer" className="home__social-icon">
          <i className="bx bxl-linkedin"></i>
        </a>
        <a href="https://www.instagram.com/azizahmadhussaini" target="_blank" rel="noopener noreferrer" className="home__social-icon">
          <i className="bx bxl-instagram"></i>
        </a>
        <a href="https://github.com/azizahmadhussaini" target="_blank" rel="noopener noreferrer" className="home__social-icon">
          <i className="bx bxl-github"></i>
        </a>
        <a href="https://wa.me/yourwhatsapplink" target="_blank" rel="noopener noreferrer" className="home__social-icon">
          <i className="bx bxl-whatsapp"></i>
        </a>
      </div>

      {/* Profile Image */}
      <div className="home__img">
        <img src={perfil} alt="Aziz Ahmad Profile" className="home__blob-img" />
      </div>
    </section>
  );
}

export default Home;
