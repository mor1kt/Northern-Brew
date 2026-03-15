import React from "react";
import { motion } from "framer-motion";

const menuItems = [
  {
    name: "Эспрессо",
    description: "Насыщенный шот с бархатным послевкусием какао.",
    price: "₸ 1 700",
    image:
      "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Капучино",
    description: "Сбалансированный эспрессо с шелковистой пеной.",
    price: "₸ 2 200",
    image:
      "https://images.unsplash.com/photo-1517705008128-361805f42e86?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Латте",
    description: "Нежный эспрессо с молоком и воздушной кремой.",
    price: "₸ 2 400",
    image:
      "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Авторские напитки",
    description: "Фирменные рецепты с сезонными акцентами.",
    price: "₸ 2 900",
    image:
      "https://images.unsplash.com/photo-1481391032119-d89fee407e44?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Десерты",
    description: "Тарты, тирамису и шоколадные муссы.",
    price: "₸ 2 600",
    image:
      "https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Выпечка",
    description: "Круассаны, миндальные слои, бриошь.",
    price: "₸ 2 000",
    image:
      "https://images.unsplash.com/photo-1504753793650-d4a2b783c15e?auto=format&fit=crop&w=900&q=80"
  }
];

const Menu = () => {
  return (
    <section id="menu" className="section menu">
      <div className="container">
        <div className="section-header">
          <p className="section-tag">Меню</p>
          <h2>Продуманные вкусы для любого настроения</h2>
        </div>
        <div className="menu-grid">
          {menuItems.map((item, index) => (
            <motion.div
              key={item.name}
              className="card menu-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              viewport={{ once: true }}
            >
              <div className="menu-image">
                <img src={item.image} alt={item.name} loading="lazy" />
              </div>
              <div className="menu-content">
                <h3>{item.name}</h3>
                <p>{item.description}</p>
                <span className="price">{item.price}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu;
