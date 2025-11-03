import React from "react";
import skillsImg from "../assets/img/work3.jpg";
import { Link } from "react-router-dom";

function Skills() {
  return (
    <section className="skills section" id="skills">
      {/* Hero Header Section */}
      <header className="back-skills">
        <div className="overlay">
          <h1 className="hero-title">My Technical Expertise</h1>
          <p className="hero-subtitle">
            I deliver reliable web development solutions tailored for businesses, startups, and creative projects.
          </p>
          <Link to="/contact" className="hero-btn">Get in Touch</Link>
        </div>
      </header>

      {/* Skills Content Section */}
      <div className="skills__container bd-grid">
        <div>
          <h2 className="skills__subtitle">Professional Skills</h2>
          <p className="skills__text">
            I specialize in front-end development and user experience design. My goal is to build clean, responsive, and user-friendly websites. Here are some of the core technologies I work with:
          </p>

          <div className="skills__data">
            <div className="skills__names">
              <i className="bx bxl-html5 skills__icon"></i>
              <span className="skills__name">HTML5</span>
            </div>
            <div className="skills__bar skills__html"></div>
            <div><span className="skills__percentage">95%</span></div>
          </div>

          <div className="skills__data">
            <div className="skills__names">
              <i className="bx bxl-css3 skills__icon"></i>
              <span className="skills__name">CSS3</span>
            </div>
            <div className="skills__bar skills__css"></div>
            <div><span className="skills__percentage">85%</span></div>
          </div>

          <div className="skills__data">
            <div className="skills__names">
              <i className="bx bxl-javascript skills__icon"></i>
              <span className="skills__name">JavaScript</span>
            </div>
            <div className="skills__bar skills__js"></div>
            <div><span className="skills__percentage">75%</span></div>
          </div>

          <div className="skills__data">
            <div className="skills__names">
              <i className="bx bxl-react skills__icon"></i>
              <span className="skills__name">React</span>
            </div>
            <div className="skills__bar skills__ux"></div>
            <div><span className="skills__percentage">80%</span></div>
          </div>
        </div>

        <div>
          <img src={skillsImg} alt="Skills Showcase" className="skills__img" />
        </div>
      </div>
    </section>
  );
}

export default Skills;
