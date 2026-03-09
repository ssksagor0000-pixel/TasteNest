import React from "react";
import "./Navbar.css";
import { FaShoppingCart } from "react-icons/fa";
import { Link } from "react-router-dom";
import TasteNest from "../../Assets/TesteNest.png";
import Symbol from "../../Assets/Symbol.png";
import Container from "../../Assets/Container.png";

const Navbar = () => {
  return (
    <nav className="navbar">

      {/* Logo */}
      <div className="logo">
        <Link to="/">
          <img src={TasteNest} alt="TasteNest Logo" />
        </Link>
      </div>

      {/* Menu */}
      <ul className="nav-links">
        <li>
          <Link to="/">
            Home <img src={Symbol} alt="" />
          </Link>
        </li>
        <li>
          <Link to="/about">About Us</Link>
        </li>
        <li>
          <Link to="/shop">
            Shop <img src={Symbol} alt="" />
          </Link>
        </li>
        <li>
          <Link to="/blog">
            Blog <img src={Symbol} alt="" />
          </Link>
        </li>
        <li>
          <Link to="/pages">
            Pages <img src={Symbol} alt="" />
          </Link>
        </li>
        <li>
          <Link to="/contact">Contact</Link>
        </li>
      </ul>

      {/* Right Side */}
      <div className="nav-right">
        {/* Shopping Cart */}
        <div className="cart">
          <Link to="/shop">
            <FaShoppingCart className="shoping" />
          </Link>
          <span className="cart-count">0</span>
        </div>

        {/* Contact Button */}
        <Link to="/contact">
          <button className="contact-btn">Contact Us</button>
        </Link>

        {/* Menu Icon */}
        <div className="menu-icon">
          <Link to="/pages">
            <img src={Container} alt="Menu Icon" />
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;