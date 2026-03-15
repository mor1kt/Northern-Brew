import React from "react";
import { motion } from "framer-motion";
import { FaStar } from "react-icons/fa";

const testimonials = [
  {
    name: "Аружан Я.",
    text: "Каждая чашка — как маленький ритуал. Honey Latte — мой любимый старт дня.",
    rating: 5
  },
  {
    name: "Данияр К.",
    text: "Очень красивый интерьер и спокойная музыка. Бариста отлично разбираются в зерне.",
    rating: 5
  },
  {
    name: "Мадина С.",
    text: "Идеально для встреч. Быстрый Wi‑Fi и потрясающий Caramel Flat White.",
    rating: 4
  }
];

const Testimonials = () => {
  return (
    <section id="reviews" className="section testimonials">
      <div className="container">
        <div className="section-header">
          <p className="section-tag">Отзывы гостей</p>
          <h2>Моменты, которые запоминаются</h2>
        </div>
        <div className="testimonials-grid">
          {testimonials.map((review, index) => (
            <motion.div
              key={review.name}
              className="card testimonial-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.07 }}
              viewport={{ once: true }}
            >
              <div className="testimonial-avatar" />
              <h3>{review.name}</h3>
              <p>{review.text}</p>
              <div className="stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <FaStar key={i} className={i < review.rating ? "filled" : ""} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
