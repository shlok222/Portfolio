import React, { useState } from 'react';
import { Link } from 'react-scroll';
import { FaBars, FaTimes } from 'react-icons/fa';
import './Navbar.scss';

const Navbar = () => {
  const [nav, setNav] = useState(false);
  const handleClick = () => setNav(!nav);

  return (
    <div className="navbar">
      <div className="navbar-container">
        <Link to="home" smooth={true} duration={500} className="logo">
          Portfolio
        </Link>

        <ul className={nav ? 'nav-menu active' : 'nav-menu'}>
          <li>
            <Link to="home" smooth={true} duration={500} onClick={handleClick}>
              Home
            </Link>
          </li>
          <li>
            <Link to="about" smooth={true} duration={500} onClick={handleClick}>
              About
            </Link>
          </li>
          <li>
            <Link to="skills" smooth={true} duration={500} onClick={handleClick}>
              Skills
            </Link>
          </li>
          <li>
            <Link to="projects" smooth={true} duration={500} onClick={handleClick}>
              Projects
            </Link>
          </li>
          <li>
            <Link to="contact" smooth={true} duration={500} onClick={handleClick}>
              Contact
            </Link>
          </li>
        </ul>

        <div className="hamburger" onClick={handleClick}>
          {!nav ? <FaBars /> : <FaTimes />}
        </div>
      </div>
    </div>
  );
};

export default Navbar;


