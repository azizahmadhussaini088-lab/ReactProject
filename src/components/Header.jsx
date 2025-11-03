// import React from 'react';
// import { Link } from 'react-router-dom';

// function Header() {
//   return (
//     <header className="l-header">
//       <nav className="nav bd-grid">
//         <div>
//           <Link to="/" className="nav__logo">Aziz Ahmad</Link>
//         </div>
//         <div className="nav__menu" id="nav-menu">
//           <ul className="nav__list">
//             <li className="nav__item"><Link to="/" className="nav__link">Home</Link></li>
//             <li className="nav__item"><Link to="/about" className="nav__link">About</Link></li>
//             <li className="nav__item"><Link to="/skills" className="nav__link">Skills</Link></li>
//             <li className="nav__item"><Link to="/work" className="nav__link">Work</Link></li>
//             <li className="nav__item"><Link to="/contact" className="nav__link">Contact</Link></li>
//           </ul>
//         </div>
//         <div className="nav__toggle" id="nav-toggle">
//           <i className='bx bx-menu'></i>
//         </div>
//       </nav>
//     </header>
//   );
// }

// export default Header;
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <header className="l-header">
      <nav className="nav bd-grid">
        <div>
          <Link to="/" className="nav__logo">Aziz Ahmad</Link>
        </div>

        <div className={`nav__menu ${menuOpen ? 'show' : ''}`} id="nav-menu">
          <ul className="nav__list">
            <li className="nav__item"><Link to="/" className="nav__link" onClick={() => setMenuOpen(false)}>Home</Link></li>
            <li className="nav__item"><Link to="/about" className="nav__link" onClick={() => setMenuOpen(false)}>About</Link></li>
            <li className="nav__item"><Link to="/skills" className="nav__link" onClick={() => setMenuOpen(false)}>Skills</Link></li>
            <li className="nav__item"><Link to="/work" className="nav__link" onClick={() => setMenuOpen(false)}>Work</Link></li>
            <li className="nav__item"><Link to="/contact" className="nav__link" onClick={() => setMenuOpen(false)}>Contact</Link></li>
          </ul>
        </div>

        <div className="nav__toggle" id="nav-toggle" onClick={toggleMenu}>
          <i className='bx bx-menu'></i>
        </div>
      </nav>
    </header>
  );
}

export default Header;
