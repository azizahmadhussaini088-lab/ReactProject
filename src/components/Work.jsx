import React, { useState } from 'react';
import work1 from '../assets/img/work1.jpg';
import work2 from '../assets/img/work2.jpg';
import work3 from '../assets/img/work3.jpg';
import work4 from '../assets/img/work4.jpg';
import work5 from '../assets/img/work5.jpg';
import work6 from '../assets/img/work6.jpg';
import { Link } from 'react-router-dom';
import '../assets/css/work.css';

function Work() {
  const works = [work1, work2, work3, work4, work5, work6];
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <section className="work section" id="work">
      {/* Hero Header Section */}
      <header className="back-work">
        <div className="overlay">
          <h1 className="hero-title">My Portfolio Showcase</h1>
          <p className="hero-subtitle">
            Explore a selection of my recent projects, crafted with creativity, precision, and passion.
          </p>
          <Link to="/contact" className="hero-btn">Get in Touch</Link>
        </div>
      </header>

      {/* Work Gallery Section */}
      <h2 className="section-title">Featured Work</h2>
      <div className="work__container bd-grid">
        {works.map((img, index) => (
          <div className="work__img" key={index} onClick={() => setSelectedImage(img)}>
            <img src={img} alt={`Project ${index + 1}`} />
          </div>
        ))}
      </div>

      {/* Modal for enlarged image */}
      {selectedImage && (
        <div className="modal" onClick={() => setSelectedImage(null)}>
          <span className="modal-close">&times;</span>
          <img src={selectedImage} alt="Enlarged project" className="modal-content" />
        </div>
      )}
    </section>
  );
}

export default Work;
// import React, { useState } from 'react';
// import { Link } from 'react-router-dom';
// import '../assets/css/work.css';

// function Work() {
//   const works = [
//     "https://colorlib.com/wp/wp-content/uploads/sites/2/portfolio-template-1.jpg",
//     "https://www.freepik.com/free-photo/modern-portfolio-website-template_123456.jpg",
//     "https://www.radiustheme.com/wp-content/uploads/2025/01/portfolio-template-creative.jpg",
//     "https://dribbble.com/shots/26710603-Modern-Portfolio-Website-Design-Landing-Page-Home-Page-UI",
//     "https://www.creative-tim.com/blog/web-design/portfolio-template-2025.jpg",
//     "https://www.hostinger.com/tutorials/web-developer-portfolio-example.jpg"
//   ];

//   const [selectedImage, setSelectedImage] = useState(null);

//   return (
//     <section className="work section" id="work">
//       {/* Hero Header Section */}
//       <header className="back-work">
//         <div className="overlay">
//           <h1 className="hero-title">My Portfolio Showcase</h1>
//           <p className="hero-subtitle">
//             Explore a selection of my recent projects, crafted with creativity, precision, and passion.
//           </p>
//           <Link to="/contact" className="hero-btn">Get in Touch</Link>
//         </div>
//       </header>

//       {/* Work Gallery Section */}
//       <h2 className="section-title">Featured Work</h2>
//       <div className="work__container bd-grid">
//         {works.map((img, index) => (
//           <div className="work__img" key={index} onClick={() => setSelectedImage(img)}>
//             <img src={img} alt={`Project ${index + 1}`} />
//           </div>
//         ))}
//       </div>

//       {/* Modal for enlarged image */}
//       {selectedImage && (
//         <div className="modal" onClick={() => setSelectedImage(null)}>
//           <span className="modal-close">&times;</span>
//           <img src={selectedImage} alt="Enlarged project" className="modal-content" />
//         </div>
//       )}
//     </section>
//   );
// }

// export default Work;
