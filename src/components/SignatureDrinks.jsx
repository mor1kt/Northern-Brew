import React from "react";
import { color, motion } from "framer-motion";

const signatureDrinks = [
  {
    name: "Honey Latte",
    description: "Медовый акцент, молочная нежность и мягкий эспрессо.",
    imageClass: "sig-1"
  },
  {
    name: "Caramel Flat White",
    description: "Шелковистый flat white с карамельной дымкой.",
    imageClass: "sig-2"
  },
  {
    name: "Cold Brew",
    description: "20-часовая экстракция, чистый и сладкий вкус.",
    imageClass: "sig-3"
  },
  {
    name: "Matcha Latte",
    description: "Церемониальная матча с ванильным молоком.",
    imageClass: "sig-4"
  }
];

const SignatureDrinks = () => {
  return (
    <section id="signature" className="section signature">
      <div className="container">
        <div className="section-header">
          <p className="section-tag">Сигнатурные напитки</p>
          <h2>Фирменные рецепты нашего бара</h2>
        </div>
        <div className="signature-grid">
          {signatureDrinks.map((drink, index) => (
            <motion.div
              key={drink.name}
              className={`card signature-card ${drink.imageClass}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              viewport={{ once: true }}
            >
              <div className="signature-overlay" />
              <div className="signature-content">
                <h3>{drink.name}</h3>
                <p className="signature-description-color">{drink.description}</p>
                <button className="btn btn-outline">Заказать</button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SignatureDrinks;
