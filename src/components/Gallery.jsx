import React from "react";
import { motion } from "framer-motion";

const Gallery = () => {
  return (
    <section id="gallery" className="section gallery">
      <div className="container">
        <div className="section-header">
          <p className="section-tag">Галерея</p>
          <h2>Интерьер Northern Brew</h2>
        </div>
        <div className="gallery-grid">
          {Array.from({ length: 4 }).map((_, index) => (
            <motion.div
              key={index}
              className={`gallery-item gallery-${index + 1}`}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              viewport={{ once: true }}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
