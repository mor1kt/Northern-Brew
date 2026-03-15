import React from "react";
import { motion } from "framer-motion";

const CTA = () => {
  return (
    <section className="section cta">
      <motion.div
        className="container cta-inner"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <div>
          <p className="section-tag">Northern Brew Coffee</p>
          <h2>Загляните в Northern Brew Coffee уже сегодня</h2>
          <p>
            Заходите за фирменными напитками, десертами ручной работы и атмосферой, где хочется
            остаться подольше.
          </p>
        </div>
        <div className="cta-actions">
          <a className="btn btn-primary" href="#location">
            Построить маршрут
          </a>
          <a className="btn btn-outline" href="#menu">
            Смотреть меню
          </a>
        </div>
      </motion.div>
    </section>
  );
};

export default CTA;
