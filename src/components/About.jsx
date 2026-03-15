import React from "react";
import { motion } from "framer-motion";

const About = () => {
  return (
    <section id="about" className="section about">
      <div className="container about-grid">
        <motion.div
          className="about-image"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        />
        <motion.div
          className="about-text"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <p className="section-tag">О нас</p>
          <h2>Для тихих пауз и смелых идей</h2>
          <p>
            Northern Brew Coffee - кофейня в самом сердце Астаны. Мы отбираем
            специальное зерно, обжариваем небольшими партиями и готовим каждую чашку с вниманием
            к деталям.
          </p>
          <p>
            Интерьер сочетает теплое дерево, мягкий текстиль и рассеянный свет - пространство
            напоминает современную гостиную. Идеально для встреч, работы и спокойных перерывов.
          </p>
          <div className="about-highlights">
            <div>
              <h4>Single-origin зерно</h4>
              <p>Этичные поставки, обжарка на месте.</p>
            </div>
            <div>
              <h4>Уютный интерьер</h4>
              <p>Продуман для комфорта и концентрации.</p>
            </div>
            <div>
              <h4>Комьюнити</h4>
              <p>Дегустации, события и кофейные ритуалы.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
