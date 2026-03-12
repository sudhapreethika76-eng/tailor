import React from "react";
import { Link } from 'react-router-dom';


import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';



import icon from '../assets/images/icon.avif';

import image1 from '../assets/images/p1.avif';
import image2 from '../assets/images/p2.jpg';
import image3 from '../assets/images/p3.jpg';
import image4 from '../assets/images/p4.jpg';
import image5 from '../assets/images/p5.avif';
import image6 from '../assets/images/p6.jpg';
import image7 from '../assets/images/p7.jpg';
import image8 from '../assets/images/p8.avif';
import image9 from '../assets/images/p9.jpg';
import image10 from '../assets/images/p10.avif';




function Products() {
  
  return (
    <>
    
      <nav
        className="navbar navbar-expand-lg px-4 shadow-sm"
        style={{ backgroundColor: 'pink'}}
      >
        <div className="container-fluid">
          <Link className="navbar-brand text-white fw-bold d-flex align-items-center" to="/">
            <img
              src={icon}
              alt="logo"
              className="img-fluid me-2"
              style={{ width: '45px', height: '45px', borderRadius: '10px' }}
            />
          FABRICA
          </Link>

          <button
            className="navbar-toggler bg-white"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNavbar"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
            <ul className="navbar-nav">
              <li className="nav-item mx-1">
                <Link to="/" className="nav-link text-white">Home</Link>
              </li>
              <li className="nav-item mx-1">
                <Link to="/products" className="nav-link text-white">Products</Link>
              </li>
              <li className="nav-item mx-1">
                <Link to="/about" className="nav-link text-white">About Us</Link>
              </li>
              <li className="nav-item mx-1">
                <Link to="/contact" className="nav-link text-white">Contact Us</Link>
              </li>
            
          
        

      

      {/* Search Bar */}
        <li className="nav-item mx-2 mb-3 px-2">
          <form className="d-flex" role="search">
            <input
              className="form-control"
              type="search"
              placeholder="Search..."
              aria-label="Search"
            />
           
          </form>
        </li>

        
        {/* Login Button */}
        <li className="nav-item mx-2">
          <Link
            to="/login"
            className="btn btn-primary fw-bold  px-3 py-1 d-flex align-items-center"
          >
            Login
          </Link>
        </li>
      </ul>
    </div>
  </div>
</nav>
      

      
      
      <br></br>    
    <h2 className="mt-3">Our Tailor-Made Collection</h2>

    <section className="productsPage">
  
  <div className="productsGrid">

    <div className="productCard">
      <span className="tag">Exclusive</span>
      <img src={image1} alt="Luxury Men's Suit" />
      <h3>Luxury Men's Suit</h3>
      <p>Elegant tailored suit for weddings and formal events.</p>
      <span className="price">₹12,999</span>
    </div>

    <div className="productCard">
      <span className="tag">Designer</span>
      <img src={image2} alt="Designer Dress" />
      <h3>Designer Dress</h3>
      <p>Exclusive evening dress with premium fabric.</p>
      <span className="price">₹9,999</span>
    </div>

    <div className="productCard">
      <span className="tag">Premium</span>
      <img src={image3} alt="Custom Shirt" />
      <h3>Custom Shirt</h3>
      <p>Tailor-made shirts for professional and casual wear.</p>
      <span className="price">₹2,499</span>
    </div>

    <div className="productCard">
      <span className="tag">Exclusive</span>
      <img src={image4} alt="Designer Saree" />
      <h3>Designer Saree</h3>
      <p>Premium saree for special occasions.</p>
      <span className="price">₹7,999</span>
    </div>

    <div className="productCard">
      <span className="tag">Premium</span>
      <img src={image5}alt="Tailored Blazer" />
      <h3>Tailored Blazer</h3>
      <p>Perfect fit blazer with premium lining.</p>
      <span className="price">₹5,499</span>
    </div>

    <div className="productCard">
      <span className="tag">Designer</span>
      <img src={image6} alt="Wedding Lehenga" />
      <h3>Wedding Lehenga</h3>
      <p>Handcrafted lehenga with exquisite embroidery.</p>
      <span className="price">₹15,999</span>
    </div>

    <div className="productCard">
      <span className="tag">Exclusive</span>
      <img src={image7} alt="Formal Coat" />
      <h3>Formal Coat</h3>
      <p>Classic winter coat with designer finishing.</p>
      <span className="price">₹6,999</span>
    </div>

    <div className="productCard">
      <span className="tag">Premium</span>
      <img src={image8} alt="Custom Kurta" />
      <h3>Custom Kurta</h3>
      <p>Traditional kurta tailored for perfect comfort.</p>
      <span className="price">₹3,499</span>
    </div>

    <div className="productCard">
      <span className="tag">Designer</span>
      <img src={image9} alt="Evening Gown" />
      <h3>Evening Gown</h3>
      <p>Elegant designer gown for parties and events.</p>
      <span className="price">₹10,499</span>
    </div>

    <div className="productCard">
      <span className="tag">Exclusive</span>
      <img src={image10} alt="Tailor-Made Vest" />
      <h3>Elegant Chudi</h3>
      <p>Premium vest for formal and casual combinations.</p>
      <span className="price">₹2,999</span>
    </div>

  </div>
</section>
        


     <footer className="footerSection">

  <div className="footerContainer">

    {/* About */}
    <div className="footerCol">
      <h3>About Us</h3>
      <p>
        YourStyle Tailors provide premium tailor-made outfits, designer collections, and perfect fittings for every occasion.
      </p>
    </div>

    {/* Quick Links */}
    <div className="footerCol">
      <h3>Quick Links</h3>
      <ul>
        <li><a href="#home">Home</a></li>
        <li><a href="#collection">Collection</a></li>
        <li><a href="#services">Services</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </div>

    {/* Services */}
    <div className="footerCol">
      <h3>Our Services</h3>
      <ul>
        <li>Custom Stitching</li>
        <li>Designer Dresses</li>
        <li>Premium Fabrics</li>
        <li>Quick Delivery</li>
      </ul>
    </div>

    {/* Contact */}
    <div className="footerCol">
      <h3>Contact Us</h3>
      <p>Email: fabrica@.com</p>
      <p>Phone: +91 9842365882</p>
      <div className="socialIcons">
        <a href="#"><i className="fab fa-facebook-f"></i></a>
        <a href="#"><i className="fab fa-instagram"></i></a>
        <a href="#"><i className="fab fa-twitter"></i></a>
      </div>
    </div>

  </div>

  <div className="footerBottom">
    &copy; 2026 Fabrica. All Rights Reserved.
  </div>

</footer>













        


</>

  );
}

export default Products;
