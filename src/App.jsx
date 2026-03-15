import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Menu from "./components/Menu";
import SignatureDrinks from "./components/SignatureDrinks";
import Gallery from "./components/Gallery";
import Testimonials from "./components/Testimonials";
import Location from "./components/Location";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import "./styles/global.css";

const App = () => {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Menu />
        <SignatureDrinks />
        <Gallery />
        <Testimonials />
        <Location />
        <CTA />
      </main>
      <Footer />
    </div>
  );
};

export default App;
