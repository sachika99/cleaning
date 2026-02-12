import { useEffect, useState } from "react";
import "./Header.css";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <>
      <header id="header" className={scrolled ? "scrolled" : ""}>
        <div className="logo">ClearView Cleaning</div>
        <button className="menu-button" onClick={toggleMenu}>
          <span></span>
          <span></span>
          <span></span>
        </button>
      </header>

      {/* Navigation Menu Modal */}
      {menuOpen && (
        <>
          <div className="menu-overlay" onClick={toggleMenu}></div>
          <div className="nav-modal">
            <button className="close-button" onClick={toggleMenu}>×</button>
            <nav className="nav-content">
              <a href="#about" onClick={toggleMenu}>About</a>
              <a href="#services" onClick={toggleMenu}>Services</a>
              <a href="#contact" onClick={toggleMenu}>Contact</a>
            </nav>
          </div>
        </>
      )}
    </>
  );
}