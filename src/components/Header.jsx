import React, { useEffect, useState } from "react";
import { FiHeart, FiMenu, FiSearch, FiShoppingCart, FiUser , } from "react-icons/fi";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  const [isMobileMenueOpen, setIsMobileMenueOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLink = [
    { id: 1, name: "Home", href: "#home" },
    { id: 2, name: "Products", href: "#products" },
    { id: 3, name: "Categories", href: "#categories" },
    { id: 4, name: "Offers", href: "#offers" },
    { id: 5, name: "About", href: "#about" },
    { id: 6, name: "Contact", href: "#contact" },
  ];

  return (
    <header className="sticky top-0 left-0 z-50 transition-all duration-300">
      <div
        className={`w-full ${
          isScrolled
            ? "bg-gray-100/95 shadow-md by-2 backdrop-blure"
            : "bg-gray-100 py-4"
        }`}
      >
        <div className="max-x-7xl max-auto px-4 sm:px-6 lg-:px-8  ">
          <div className="flex flex-col md:flex-row justify-between items-center gap-3 md:gap-6">
            <div className="flex  justify-between items-center  w-full md:w-auto">
              <a href="/" className="text-pink-600 font-bold text-2xl font-serif">
                ShopEase
              </a>
              <button className="md:hidden text-gray-600 hover:text-indigo-600"
                onClick={() => setIsMobileMenueOpen(!isMobileMenueOpen)}
                aria-label="Toggel mobile menu">
                <FiMenu size={25} />
              </button>
            </div>
            <div className="w-full md:flex-1 max-w-sm">
              <div className="relative w-full">
                <input type="text" placeholder="Search..." className="w-full text-sm border border-gray-300 rounded-full px-3 py-2 
                focus:outline-none focus:ring-1 focus:ring-indigo-500" />
                <button className="absolute cursor-pointer right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-indigo-700 "
                aria-label="Search button">
                  <FiSearch size={16}/>
                </button>
              </div>
            </div>
            <div className="flex justify-center items-center space-x-4 w-full md:w-auto ">
              <button className="relative p-2 text-gray-700 hover:text-pink-600 cursor-pointer " aria-label="wishlist">
              <FiHeart size={20}/>
              <span className="absolute -top-1 -right-1 bg-pink-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center ">2</span>
            </button>
            <button className="relative p-2 text-gray-700 hover:text-pink-600 cursor-pointer " aria-label="Cart">
              <FiShoppingCart size={20}/>
              <span className="absolute -top-1 -right-1 bg-pink-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center ">3</span>
            </button>
            <button className="relative p-2 text-gray-700 hover:text-pink-600 cursor-pointer " aria-label="User">
              <FiUser size={20}/>
              
            </button>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-pink-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="hidden md:flex justify-center py-3">
          <ul className="flex flex-wrap gap-6 font-medium text-white text-sm">
            {navLink.map((item)=>(
              <li key={item.id}> 
              <a href={item.href} className="text-[18px] hover:text-pink-300 transition-colors" > {item.name} </a> 
              </li>
            ))}
          </ul>
          </nav>
          {isMobileMenueOpen && (
            <div className="md:hidden text-center mt-2 bg-white rounded-lg shadow-md space-y-3 p-4 text-amber-950">
              {navLink.map((item)=>(
                <a  key={item.id} href={item.href} className="block hover:text-amber-600 text-sm font-medium">
                  {item.name}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
