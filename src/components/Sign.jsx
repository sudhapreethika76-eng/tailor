import React from "react";
import { Link } from 'react-router-dom';


import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';



import icon from '../assets/images/icon.avif';





function Sign() {
  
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
  
    
         


<section className="signupPage">

  <div className="signupForm">

    <h2>Sign up Fabrica</h2>

    <input type="text" placeholder="Full Name" />

    <input type="email" placeholder="Email Address" />

    <input type="password" placeholder="Password" />

    <input type="password" placeholder="Confirm Password" />

    <button className="signupBtn">Sign Up</button>

    <p className="signupText">
      Already have an account? <a href="#">Login</a>
    </p>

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

export default Sign;
