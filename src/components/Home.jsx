import React from "react";
import { Link } from 'react-router-dom';


import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';



import icon from '../assets/images/icon.avif';

import image1 from '../assets/images/d1.avif';

import image2 from '../assets/images/d2.avif';

import image3 from '../assets/images/d3.avif';



function Home() {
  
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
    

    
        


      {/* Hero Section */}

      <section className="heroSection">

        <div className="heroContent">
          <h1>Luxury Stitching For Perfect Fit</h1>

          <p>
            Custom tailoring for suits, shirts, blouses and wedding dresses.
          </p>

          <button className="heroButton">
            Book Appointment
          </button>
        </div>

      </section>

<br></br>



<section className="heroPremium">

      <h3>Choose Your Fabric</h3>
      <br></br>

        {/* Floating Fabric Cards */}
        <div className="fabricCards">
          <div className="fabricCard card1">Cotton Fabric</div>
          <div className="fabricCard card2">Silk Fabric</div>
          <div className="fabricCard card3">Designer Wear</div>
        </div>

      
    </section>
 

      
<br></br>

      
<section className="featuredSection">
  <h2 className="sectionHeading">Our Best Designs</h2>
  <div className="featuredGrid">
    <div className="featuredCard">
      <img src={image1} alt="Luxury Suit" />
      <h3>Luxury Men's Suit</h3>
      <p>Elegant design with premium fabrics and perfect stitching.</p>
      <button className="ctaBtn">Order Now</button>
    </div>
    <div className="featuredCard">
      <img src={image2} alt="Designer Dress" />
      <h3>Designer Dress</h3>
      <p>Exclusive patterns for weddings and special occasions.</p>
      <button className="ctaBtn">Order Now</button>
    </div>
    <div className="featuredCard">
      <img src={image3} alt="Custom Shirt" />
      <h3>Custom Shirt</h3>
      <p>Tailor-made shirts for professional & casual looks.</p>
      <button className="ctaBtn">Order Now</button>
    </div>
  </div>
</section>


       

        

 

<br></br>
    <br></br>  
<section className="heroPremium">
<h3>Our Signature Fabrics</h3>
<br></br>
<br></br>
  {/* Floating Fabric Cards */}
  <div className="fabricCards">
    <div className="fabricCard card1">
      <h3>Cotton Comfort</h3>
      <p>Soft, breathable fabrics perfect for everyday wear. Smooth and comfortable for all seasons.</p>
    </div>
    <div className="fabricCard card2">
      <h3>Silk Luxury</h3>
      <p>Elegant silk textures designed for formal and designer outfits. Experience true luxury and shine.</p>
    </div>
    <div className="fabricCard card3">
      <h3>Tailor's Signature</h3>
      <p>Exclusive designs crafted with precision. Perfect fit and premium finishing in every stitch.</p>
    </div>
  </div>

</section>
  

<br></br>









<section className="hero">
  <h1>Your Style, Our Fabric</h1>
  <p>Bespoke tailoring with premium fabrics and perfect fit.</p>
  <div className="buttons">
    <button className="primary">Book Appointment</button>
    <button className="secondary">Explore Designs</button>
  </div>
</section>

        <br></br>
        <br></br>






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

export default Home;
