import React, { useState, useEffect } from "react";
import product1 from "../assets/porduct1.jpg";
import product2 from "../assets/product2.jpg";
import product3 from "../assets/product3.jpg";
import product4 from "../assets/product4.jpg";
import product5 from "../assets/product5.jpg";
import product6 from "../assets/product6.jpg";
import product7 from "../assets/product7.jpg";
import product8 from "../assets/product8.jpg";
import product9 from "../assets/product9.jpg";
import product10 from "../assets/product10.jpg";
import product11 from "../assets/product11.jpg";
import {
  FiChevronLeft,
  FiChevronRight,
  FiHeart,
  FiShoppingBag,
  FiShoppingCart,
  FiStar,
} from "react-icons/fi";

const Products = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [productPerPage, setProductPerPage] = useState(4);
  const products = [
    {
      id: 1,
      image: product1,
      name: "Dior",
      rating: 4.5,
      price: 95,
      discount: 20,
    },
    {
      id: 2,
      image: product2,
      name: "Dior",
      rating: 4.7,
      price: 120,
      discount: 40,
    },
    {
      id: 3,
      image: product3,
      name: "Dior",
      rating: 4.7,
      price: 75,
      discount: 5,
    },
    {
      id: 4,
      image: product4,
      name: "Dior",
      rating: 4.5,
      price: 94.99,
      discount: 20,
    },
    {
      id: 5,
      image: product5,
      name: "Dior",
      rating: 4,
      price: 97,
      discount: 10,
    },
    {
      id: 6,
      image: product6,
      name: "Dior",
      rating: 4.8,
      price: 137,
      discount: 50,
    },
    {
      id: 7,
      image: product7,
      name: "Dior",
      rating: 4.6,
      price: 100,
      discount: 10,
    },
    {
      id: 8,
      image: product8,
      name: "Dior",
      rating: 4.3,
      price: 49.99,
      discount: 0,
    },
    {
      id: 9,
      image: product9,
      name: "Dior",
      rating: 4.1,
      price: 66,
      discount: 5,
    },
    {
      id: 10,
      image: product10,
      name: "Dior",
      rating: 4.5,
      price: 59.99,
      discount: 0,
    },
    {
      id: 11,
      image: product11,
      name: "Dior",
      rating: 4.2,
      price: 88.99,
      discount: 10,
    },
  ];

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setProductPerPage(1);
      } else if (window.innerWidth < 768) {
        setProductPerPage(2);
      } else if (window.innerWidth < 1024) {
        setProductPerPage(3);
      } else {
        setProductPerPage(4);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const totalSlider = Math.ceil(products.length / productPerPage);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === totalSlider - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? totalSlider - 1 : prev - 1));
  };

  const visibleProducts = products.slice(
    currentSlide * productPerPage,
    (currentSlide + 1) * productPerPage
  );

  return (
    <section id="products" className="scroll-mt-20 py-12 bg-gray-50 ">
      <div className="container px-4 mx-auto">
        <div data-aos='fade-up' data-aos-delay='400' className="flex justify-between items-center mb-8">
          <h1 className="text-pink-900 md:text-3xl text-2xl font-serif font-bold">
            Featured Products
          </h1>
          <div className="flex space-x-4">
            <button
              onClick={prevSlide}
              className="p-2 rounded-full bg-white text-pink-600 hover:bg-pink-200 transition-colors"
              aria-label="pre slide"
            >
              <FiChevronLeft size={24} />
            </button>

            <button
              onClick={nextSlide}
              className="p-2 rounded-full bg-white text-pink-600 hover:bg-pink-200 transition-colors"
              aria-label="next slide"
            >
              <FiChevronRight size={24} />
            </button>
          </div>
        </div>

        <div data-aos='fade-up' data-aos-delay='500' className="relative overflow-hidden">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {visibleProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-lg shadow-md overflow-hidden transition-all duration-300 hover:scale-105"
              >
                <div className="relative">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="object-cover w-full h-64"
                  />
                  {product.discount > 0 && (
                    <span className="absolute top-3 right-3 px-2 py-1 rounded-full bg-red-500 text-white text-xs font-bold">
                      -{product.discount} %
                    </span>
                  )}
                  <button className="absolute top-3 left-3 p-2 bg-white rounded-full hover:bg-pink-100 text-gray-700 shadow-md cursor-pointer ">
                    <FiHeart size={18} />
                  </button>
                </div>

                <div className="p-4">
                  <div className="flex items-center mb-3">
                    {[...Array(5)].map((_, i) => (
                      <FiStar
                        key={i}
                        size={16}
                        className={
                          i < Math.floor(product.rating)
                            ? "text-yellow-400 fill-current"
                            : "text-gray-300"
                        }
                      />
                    ))}

                    <span className="text-sm ml-1 text-gray-500">
                      ({product.rating})
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold mb-1 text-gray-500">
                    {product.name}
                  </h3>

                  <div className="flex justify-between items-center">
                    <div>
                      <span className="text-lg text-pink-600 font-bold">
                        $
                        {(product.price * (1 - product.discount / 100)).toFixed(
                          2
                        )}
                      </span>
                      {product.discount > 0 && (
                        <span className="text-gray-500 text-sm ml-2 line-through">
                          ${product.price.toFixed(2)}
                        </span>
                      )}
                    </div>
                    <button className="p-2 bg-pink-950 text-white rounded-full hover:bg-pink-700 transition-colors cursor-pointer">
                      <FiShoppingCart size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center space-x-3 mt-6">
          {[...Array(totalSlider)].map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full ${
                currentSlide === index ? "bg-pink-950" : "bg-gray-400" }`}
              aria-label={`Go to slide ${index + 1}`}>

            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
