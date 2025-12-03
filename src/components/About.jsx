import React from "react";
import pro15 from "../assets/about.jpg";
const About = () => {
  return (
    <section id="about" className="min-h-screen scroll-mt-20 bg-gradient-to-b from-gray-50 to-white px-4 py-16 sm:px-6 lg:px-8 mt-10">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col lg:flex-row gap-12 ">
          <div className="lg:w-1/2">
            <div className="relative rounded-2xl overflow-hidden h-96 shadow-xl hover:scale-105 transition-transform duration-300">
              <img
                src={pro15}
                alt="Luxury perfume"
                className="object-cover w-full h-full "/>

              <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-50">
                <div className="absolute bottom-0 left-0 p-6 text-white">
                  <h3 className="text-xl font-bold mb-1 ">Since 2010</h3>
                  <p>Lorem ipsum dolor sit amet consectetur</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2 flex flex-col justify-center">
            <div data-aos="fade-left" data-aos-delay="400">
              <h2 className="text-3xl font-serif text-pink-800 mb-4 font-bold">
                About Us
              </h2>
              <p className="text-lg text-gray-600 mb-4">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Nihil
                dignissimos saepe possimus praesentium alias, ipsum recusandae
                officiis, magnam odio dicta reprehenderit harum, iusto vel
                similique ipsa aliquam rem necessitatibus nemo!
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white rounded-lg shadow-md border border-gray-100 hover:scale-105 transition-transform duration-400 hover:shadow-xl p-5">
                  <h3 className="text-pink-500 text-lg font-bold">500+</h3>
                  <p className="text-gray-600 text-lg">Uniqe fragances</p>
                </div>
                <div className="bg-white rounded-lg shadow-md hover:scale-105 transition-transform duration-400 hover:shadow-xl p-6">
                  <h3 className="text-pink-500 text-lg font-bold">50+</h3>
                  <p className="text-gray-600 text-lg">Countries worldwide</p>
                </div>
                <div className="bg-white rounded-lg shadow-md hover:scale-105 transition-transform duration-400 hover:shadow-xl p-6">
                  <h3 className="text-pink-500 text-lg font-bold">100%</h3>
                  <p className="text-gray-600 text-lg">
                    Coustomer satisfaction
                  </p>
                </div>
                <div className="bg-white rounded-lg shadow-sm hover:scale-105 hover:shadow-md transition-transform duration-400 p-6">
                  <h3 className="text-pink-500 text-lg font-bold">24/7</h3>
                  <p className="text-gray-600 text-lg">Coustomer support</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
