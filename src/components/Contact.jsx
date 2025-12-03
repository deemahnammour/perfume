import React from "react";
import { FaEnvelope, FaMapMarkedAlt , FaFacebook, FaInstagram,FaTwitter } from "react-icons/fa";
import { FiPhoneCall } from "react-icons/fi";

const Contact = () => {
  return (
    <section
      id="contact"
      className="bg-pink-900 min-h-screen scroll-mt-20 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-6">
          <h1 className="text-4xl text-white font-serif font-bold mb-3">
            Contact Us
          </h1>
          <p className="text-gray-300 text-lg mb-10">
            Lorem ipsum dolor sit amet consectetur, adipisicing elit.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">


        <div className="bg-white p-6 border border-gray-100 rounded-lg shadow-xl">
          <h2 className="text-2xl  text-gray-900 font-serif font-semibold mb-4">
            Send Us a Message
          </h2>
          <form className="space-y-6">
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">
                Your name
              </label>
              <input
                type="text"
                className="px-4 py-3 w-full border border-gray-200 rounded-lg focus:border-transparent
                        focus:ring-2 focus:ring-gray-500 "
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">
                Your Email
              </label>
              <input
                type="email"
                className="px-4 py-3 w-full border border-gray-200 rounded-lg focus:border-transparent
                        focus:ring-2 focus:ring-gray-500 "
                placeholder="Your@email.com"
              />
            </div>
            <div>
              <label
                rows="5"
                className="text-sm font-medium text-gray-700 block mb-1"
              >
                Your Message
              </label>
              <textarea
                type="text"
                className="px-4 py-3 w-full border border-gray-200 rounded-lg focus:border-transparent
                        focus:ring-2 focus:ring-gray-500 "
                placeholder="Tell us about your fragrance needs..."
              />
            </div>
            <button className="w-full bg-pink-700 hover:bg-pink-800 text-white text-lg py-3 px-6 rounded-lg font-medium shadow-md transition duration-300">
              Send Message
            </button>
          </form>
        </div>
        <div className="space-y-8">
          <div className="bg-white border border-gray-100 rounded-lg p-6 shadow-xl">
            <h2 className="text-2xl text-gray-900 font-bold font-serif mb-6">
              Contant Information
            </h2>
            <div className="space-y-6">
              <div className="flex items-start ">
                <div className="bg-pink-200 rounded-full p-3 mr-4">
                  <FiPhoneCall className="text-pink-900 text-lg" />
                </div>
                <div>
                  <h3 className="text-lg font-medium text-gray-900">Phone</h3>
                  <p className="text-gray-800">+1 (234) 567-8999</p>
                  <p className="text-sm text-gray-600">Mon-Fri:9am - 6pm</p>
                </div>
              </div>
              <div className="flex items-start ">
                <div className="bg-pink-200 rounded-full p-3 mr-4">
                  <FaEnvelope className="text-pink-900 text-lg" />
                </div>
                <div>
                  <h3 className="text-lg font-medium text-gray-900">Email</h3>
                  <p className="text-gray-800">contact@perfume.com</p>
                  <p className="text-sm text-gray-600">support@oerfume.com</p>
                </div>
              </div>
              <div className="flex items-start ">
                <div className="bg-pink-200 rounded-full p-3 mr-4">
                  <FaMapMarkedAlt className="text-pink-900 text-lg" />
                </div>
                <div>
                  <h3 className="text-lg font-medium text-gray-900">
                    Our Boutiqe
                  </h3>
                  <p className="text-gray-800">123 Perfume Street</p>
                  <p className="text-sm text-gray-600">Paris, France 75001</p>
                </div>
              </div>
            </div>
            <div className="mt-20">
              <h2 className="text-xl text-pink-900 font-bold mb-4">
                Follow Us
              </h2>
              <div className="flex space-x-3">
                <a
                  href="#"
                  className=" bg-pink-200 hover:bg-pink-300 transition duration-300 rounded-full p-3 "
                >
                  <FaInstagram className="text-pink-900 " />
                </a>
                <a
                  href="#"
                  className=" bg-pink-200 hover:bg-pink-300 transition duration-300 rounded-full p-3 "
                >
                  <FaFacebook className="text-pink-900 " />
                </a>
                <a
                  href="#"
                  className=" bg-pink-200 hover:bg-pink-300 transition duration-300 rounded-full p-3  "
                >
                  <FaTwitter className="text-pink-900 " />
                </a>
              </div>
              <div>

              </div>
            </div>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
