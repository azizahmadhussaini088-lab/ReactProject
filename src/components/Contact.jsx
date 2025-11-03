// import React from 'react';

// function Contact() {
//   return (
//     <section className="contact section" id="contact">
//          <header className="back-Contact">
//            <div className="overlay">
//           <h1 className="hero-title">Contact Us</h1>
//           <p className="hero-subtitle">
//              I'm here to connect and collaborate. Feel free to reach out anytime!
//           </p>
//           {/* <a href="/contact" className="hero-btn">Get in Touch</a> */}
//         </div>
//       </header>
//        <h2 className="section-title">Get in Touch</h2>
//       <div className="contact__container bd-grid">
//         <form className="contact__form">
//           <input type="text" placeholder="Your Name" className="contact__input" required />
//           <input type="email" placeholder="Your Email" className="contact__input" required />
//           <textarea rows="8" className="contact__input" placeholder="Your Message" required></textarea>
//           <input type="submit" value="Send Message" className="contact__button button" />
//         </form>
//       </div>
//     </section>
//   );
// }

// export default Contact;
import React from 'react';

function Contact() {
  return (
    <section className="contact section" id="contact">
      {/* Hero Header Section */}
      <header className="back-contact">
        <div className="overlay">
          <h1 className="hero-title">Contact Me</h1>
          <p className="hero-subtitle">
            I'm here to connect and collaborate. Feel free to reach out anytime!
          </p>
        </div>
      </header>

      {/* Contact Form + Map Section */}
      <h2 className="section-title">Get in Touch</h2>
      <div className="contact__container bd-grid contact__grid">
        {/* Contact Form */}
        <form className="contact__form">
          <input type="text" placeholder="Your Name" className="contact__input" required />
          <input type="email" placeholder="Your Email" className="contact__input" required />
          <textarea rows="8" className="contact__input" placeholder="Your Message" required></textarea>
          <input type="submit" value="Send Message" className="contact__button button" />
        </form>

        {/* Embedded Google Map */}
        <div className="contact__map">
          <iframe
            title="Google Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3239.118216947529!2d69.172332!3d34.555349!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38d16f5d7e5c3e7f%3A0x7c6f2e4f6e4b2f6a!2sKabul%2C%20Afghanistan!5e0!3m2!1sen!2saf!4v1700000000000!5m2!1sen!2saf"
            width="100%"
            height="300"
            style={{ border: 0, borderRadius: '10px' }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </section>
  );
}

export default Contact;
