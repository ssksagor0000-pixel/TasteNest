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

      
      <div className="logo">
        <Link to="/">
          <img src={TasteNest} alt="TasteNest Logo" />
        </Link>
      </div>

     
      <ul className="nav-links">

        <li>
          <details>
            <summary>
              Home <img src={Symbol} alt="" />
            </summary>

            <ul className="dropdown">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/hometwo">HomeTwo</Link>
              </li>
            </ul>
          </details>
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

     
      <div className="nav-right">

       
        <div className="cart">
          <Link to="/shop">
            <FaShoppingCart className="shopping" />
          </Link>
          <span className="cart-count">0</span>
        </div>

       
        <Link to="/contact">
          <button className="contact-btn">Contact Us</button>
        </Link>

       
        <div className="menu-icon">
          <img src={Container} alt="Menu Icon" />
        </div>

      </div>
    </nav>
  );
};

export default Navbar;