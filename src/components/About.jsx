import React from "react";
import { Link } from 'react-router-dom';


import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';



import icon from '../assets/images/icon.avif';

import image1 from '../assets/images/a1.jpg';

import image2 from '../assets/images/a2.jpg';

import image3 from '../assets/images/a3.avif';
import image4 from '../assets/images/a4.avif';

import image5 from '../assets/images/a5.jpg';





function About() {
  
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

<section className="ourStory">

  <div className="storyContainer">

    <div className="storyImage">
      <img src={image1} alt="Tailor Craft"/>
    </div>

    <div className="storyContent">
      <h2>Our Story</h2>

      <p>
        Our journey began with a simple passion — creating perfectly tailored
        outfits that make people feel confident and stylish. What started as a
        small tailoring craft has grown into a place where tradition meets
        modern fashion.
      </p>

      <p>
        Every design we create carries dedication, precision, and love for the
        art of tailoring. From elegant blouses to designer outfits, our mission
        is to craft clothing that fits beautifully and tells a story of style.
      </p>

      <button className="storyBtn">Explore Our Craft</button>
    </div>

  </div>

</section>





      
 


<section className="transformSection">

<h2 className="sectionTitle">Before & After Stitch Transformation</h2>

<div className="transformGrid">

<div className="transformCard">
<img src={image2} alt="fabric"/>
<h3>Fabric Selection</h3>
<p>Choose premium fabrics for your perfect outfit.</p>
</div>

<div className="transformCard">
<img src={image3}alt="measurement"/>
<h3>Perfect Measurement</h3>
<p>Professional body measurements for ideal fitting.</p>
</div>

<div className="transformCard">
<img src={image4} alt="stitching"/>
<h3>Expert Stitching</h3>
<p>Skilled tailoring with precision and care.</p>
</div>

<div className="transformCard">
<img src={image5} alt="final outfit"/>
<h3>Final Designer Outfit</h3>
<p>A beautiful custom outfit ready to wear.</p>
</div>

</div>

</section>






<section className="processSection">

  <h2 className="processTitle">Our Tailoring Process</h2>

  <div className="timeline">

    <div className="timelineItem">
      <div className="timelineCircle">1</div>
      <div className="timelineContent">
        <h3>Consultation</h3>
        <p>We understand your design ideas and fabric preferences.</p>
      </div>
    </div>

    <div className="timelineItem">
      <div className="timelineCircle">2</div>
      <div className="timelineContent">
        <h3>Measurements</h3>
        <p>Precise body measurements for the perfect fitting.</p>
      </div>
    </div>

    <div className="timelineItem">
      <div className="timelineCircle">3</div>
      <div className="timelineContent">
        <h3>Expert Stitching</h3>
        <p>Our skilled tailors craft your outfit with precision.</p>
      </div>
    </div>

    <div className="timelineItem">
      <div className="timelineCircle">4</div>
      <div className="timelineContent">
        <h3>Final Delivery</h3>
        <p>Your perfectly tailored outfit is ready to wear.</p>
      </div>
    </div>

  </div>

</section>







    

    {/* Feature Topics */}

        <h3> Why Choose Us</h3>

        <div className="heroFeatures">

          <div className="featureCard">
            <h3>Custom Stitching</h3>
            <p>Designed according to your style and fit.</p>
          </div>

          <div className="featureCard">
            <h3>Perfect Measurement</h3>
            <p>Professional measurements for perfect fitting.</p>
          </div>

          <div className="featureCard">
            <h3>Premium Fabrics</h3>
            <p>High quality materials for long lasting wear.</p>
          </div>

          <div className="featureCard">
            <h3>Quick Delivery</h3>
            <p>Fast and reliable stitching service.</p>
          </div>

        </div>

        


      
      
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

export default About;
