import React, { useState } from "react";
import { FaCoffee, FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleToggle = () => setIsOpen((prev) => !prev);
  const handleClose = () => setIsOpen(false);

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <a href="#home" className="logo" onClick={handleClose}>
          <FaCoffee /> Northern Brew Coffee
        </a>

        <nav className={`nav-links ${isOpen ? "open" : ""}`}>
          {[
            ["О нас", "about"],
            ["Меню", "menu"],
            ["Сигнатуры", "signature"],
            ["Галерея", "gallery"],
            ["Отзывы", "reviews"],
            ["Локация", "location"]
          ].map(([label, id]) => (
            <a key={id} href={`#${id}`} onClick={handleClose}>
              {label}
            </a>
          ))}
          <a href="#menu" className="btn btn-primary" onClick={handleClose}>
            Смотреть меню
          </a>
        </nav>

        <button className="icon-btn" onClick={handleToggle} aria-label="Открыть меню">
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>
    </header>
  );
};

export default Navbar;
