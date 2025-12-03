import { useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import AOS from "aos";
import "aos/dist/aos.css";
import Products from "./components/Products";
import Categories from "./components/Categories";
import Offers from "./components/Offers";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

const App = () => {
  useEffect(() => {
    AOS.init(
      {
        duration: 1000,
      },
      []
    );
  });

  return (
    <div>
      <Header />
      <Hero />
      <Products />
      <Categories />
      <Offers />
      <About/>
      <Contact/>
      <Footer/>
    </div>
  );
};

export default App;
