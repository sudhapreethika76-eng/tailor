import React from "react";
import { Link } from 'react-router-dom';


import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';



import icon from '../assets/images/icon.avif';

import image1 from '../assets/images/c1.jpg';

import image2 from '../assets/images/c2.avif';

import image3 from '../assets/images/c3.jpg';





function Contact() {
  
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
      

      
      
      
        <section className="contactSection">

  <h2 className="contactTitle">Contact Us</h2>

  <div className="contactContainer">

    {/* Left Side Info */}

    <div className="contactInfo">

      <h3>Visit Our Fabrica</h3>

      <p>
        Have a design in mind? Visit our shop or contact us for
        custom stitching, designer outfits, and perfect fitting.
      </p>

      <div className="infoItem">
        <strong>📍 Address:</strong>
        <p>23/876 valluvar street , Anna nagar, Chennai</p>
      </div>

      <div className="infoItem">
        <strong>📞 Phone:</strong>
        <p>+91 9842365882</p>
      </div>

      <div className="infoItem">
        <strong>✉ Email:</strong>
        <p>fabrica@.com</p>
      </div>

    </div>


    {/* Right Side Form */}

    <div className="contactForm">

      <input type="text" placeholder="Your Name" />

      <input type="email" placeholder="Your Email" />

      <textarea placeholder="Your Message"></textarea>

      <button>Send Message</button>

    </div>

  </div>

</section>
        






<section className="happySection">

  <h2 className="happyTitle">Happy Customers</h2>

  <div className="happyContainer">

    <div className="happyCard">
      <img src={image1} alt="customer"/>
      <h3>Priya</h3>
      <p>"Perfect blouse stitching and beautiful fitting!"</p>
    </div>

    <div className="happyCard">
      <img src={image2} alt="customer"/>
      <h3>Anjali</h3>
      <p>"Loved the designer chudi stitching."</p>
    </div>

    <div className="happyCard">
      <img src={image3} alt="customer"/>
      <h3>Ram</h3>
      <p>"Very professional tailoring service."</p>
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

export default Contact;
