import React from "react";
import { motion } from "framer-motion";
import { FaMapMarkerAlt, FaPhoneAlt, FaClock } from "react-icons/fa";

const Location = () => {
  return (
    <section id="location" className="section location">
      <div className="container location-grid">
        <motion.div
          className="location-info"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="section-tag">Где мы</p>
          <h2>Астана, Казахстан</h2>
          <p>
            Мы находимся в центре города - рядом с набережной. Здесь легко спрятаться от
            городской суеты и насладиться спокойной атмосферой.
          </p>
          <ul className="info-list">
            <li>
              <FaMapMarkerAlt />
              пр-т Тәуелсіздік, 12, Астана
            </li>
            <li>
              <FaClock />
              Ежедневно 7:30 - 22:00
            </li>
            <li>
              <FaPhoneAlt />
              +7 (7172) 123-456
            </li>
          </ul>
        </motion.div>
        <motion.div
          className="map-placeholder"
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="map-inner">
            <span>Здесь будет карта</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Location;
