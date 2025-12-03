import React from "react";
import pro12 from "../assets/product12.jpg";
import pro13 from "../assets/product13.jpg";
import pro14 from "../assets/product14.jpg";
import pro15 from "../assets/product15.jpg";
import pro16 from "../assets/product16.jpg";
import pro17 from "../assets/product17.jpg";

const categories = [
  {
    id: 1,
    image: pro12,
    alt: "Men's Perfumes",
    title: "Men's Collection",
    description: "amet cosectetur adipisicing elit",
  },
  {
    id: 2,
    image: pro13,
    alt: "wonem's Perfumes",
    title: "Women's Collection",
    description: "amet cosectetur adipisicing elit",
  },
  {
    id: 3,
    image: pro14,
    alt: "Luxury Perfumes",
    title: "Luxury Editions",
    description: "amet cosectetur adipisicing elit",
  },
  {
    id: 4,
    image: pro15,
    alt: "Unisex Perfumes",
    title: "Unisex Editions",
    description: "amet cosectetur adipisicing elit",
  },
  {
    id: 5,
    image: pro16,
    alt: "Arabic Oud",
    title: "Arabic Oud",
    description: "amet cosectetur adipisicing elit",
  },
  {
    id: 1,
    image: pro17,
    alt: "Gift Sets",
    title: "Gift Packages",
    description: "amet cosectetur adipisicing elit",
  },
];

const Categories = () => {
  return (
    <section id="categories" className="py-16 bg-white scroll-mt-20">
      <div className="container mx-auto px-4">
        <div data-aos='fade-up' data-aos-delay='400' className="text-center mb-12">
          <h1 className="text-pink-800 font-bold font-serif mb-3 text-3xl">
            Explore Our Fragrance Collection
          </h1>
          <p className="text-gray-700 text-lg max-w-2xl mx-auto">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {categories.map((category, index) => (
            <div data-aos='fade-up' data-aos-delay='400'
              key={index}
              className="relative group rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300">
              <div className="h-64 overflow-hidden">
                <img
                  src={category.image}
                  alt={category.alt}
                  className="w-full h-full group-hover:scale-105 object-cover transition-transform duration-500"/>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent ">
                <div className="absolute p-6 bottom-0 left-0 ">
                    <h3 className="text-xl font-semibold text-white mb-1 ">{category.title}</h3>
                    <p className="text-gray-200">{category.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
