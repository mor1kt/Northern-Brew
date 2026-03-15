import React from "react";
import { FaInstagram, FaFacebookF, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <h3 className="logo">Northern Brew Coffee</h3>
          <p>
            Специальное кофе, отборные плейлисты и пространство, где приятно замедлиться.
            Варим в Астане с 2026 года.
          </p>
          <div className="socials">
            <a href="#">
              <FaInstagram />
            </a>
            <a href="#">
              <FaFacebookF />
            </a>
            <a href="#">
              <FaTwitter />
            </a>
          </div>
        </div>
        <div>
          <h4>Разделы</h4>
          <ul>
            <li>
              <a href="#about">О нас</a>
            </li>
            <li>
              <a href="#menu">Меню</a>
            </li>
            <li>
              <a href="#signature">Сигнатуры</a>
            </li>
            <li>
              <a href="#location">Локация</a>
            </li>
          </ul>
        </div>
        <div>
          <h4>Контакты</h4>
          <ul>
            <li>пр-т Тәуелсіздік, 12, Астана</li>
            <li>+7 (7172) 123-456</li>
            <li>hello@northernbrew.coffee</li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2026 Northern Brew Coffee. Все права НЕ защищены.</p>
      </div>
    </footer>
  );
};

export default Footer;
