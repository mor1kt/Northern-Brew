import React from "react";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-overlay" />
      <div className="hero-decor decor-1" />
      <div className="hero-decor decor-2" />
      <div className="hero-decor decor-3" />

      <div className="container hero-content">
        <motion.div
          className="hero-text"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="eyebrow">Премиальный специальный кофе в Астане</p>
          <h1>Лучший кофе в Астане</h1>
          <p className="subtitle">
            Свежая обжарка, уютная атмосфера и продуманные детали для вдохновляющих встреч,
            продуктивных утренних часов и спокойных вечеров.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#menu">
              Смотреть меню
            </a>
            <a className="btn btn-outline" href="#location">
              Посетить нас
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero-card"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
        >
          <h3>Работаем ежедневно</h3>
          <p>Пн - Пт: 7:30 - 21:00</p>
          <p>Сб - Вс: 8:00 - 22:00</p>
          <div className="hero-card-line" />
          <p className="hero-card-note">Фирменные напитки, авторские десерты и теплое пространство.</p>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
