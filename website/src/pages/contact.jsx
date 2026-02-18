import React, { useEffect } from "react";
import "../styles/contact.css";
import "../styles/homePage.css";
import { useNavigate } from "react-router-dom";

// ✅ FontAwesome
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFacebookF, faLinkedinIn, faInstagram } from "@fortawesome/free-brands-svg-icons";

const Contact = () => {

  const navigate = useNavigate();

  useEffect(() => {
      window.scrollTo(0, 0);
       }, []);

  /* ================= SCROLL REVEAL ================= */
 useEffect(() => {
  const reveals = document.querySelectorAll(".reveal");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
        }
      });
    },
    {
      threshold: 0.15,
      rootMargin: "0px 0px -50px 0px",
    }
  );

  reveals.forEach((el) => observer.observe(el));

  return () => {
    reveals.forEach((el) => observer.unobserve(el));
  };
}, []);
  return (
    <div className="homepage">

      {/* ================= NAVBAR ================= */}
      <nav className="navbar">
        <div className="logo">
          <img
            src="/quimicaLogo.png"
            alt="QUIMICA Logo"
            className="navbar-logo"
          />
          <span>QUIMICA</span>
        </div>

        <div
          className="hamburger"
          onClick={() =>
            document.querySelector(".nav-links").classList.toggle("active")
          }
        >
          ☰
        </div>

        <ul className="nav-links">
          <li><a onClick={() => navigate("/")}>Home</a></li>
          <li><a onClick={() => navigate("/events")}>Events</a></li>
          <li><a onClick={() => navigate("/ourTeam")}>Our Team</a></li>
          <li><a onClick={() => navigate("/contact")}>Contact</a></li>
        </ul>
      </nav>

      {/* ================= TEAM HERO ================= */}
      <section className="team-hero reveal reveal-top">
        <h1>Acknowledgement</h1>
        <p>Meet our Professors</p>
      </section>

      {/* ================= TEAM CARDS ================= */}
      <section className="team-container">

        {/* Card 1 */}
        <div className="team-card reveal reveal-left">
          <div className="card-inner">
            <div className="card-front">
              <img src="/quimicaLogo.png" alt="Member" />
              <h3>Name</h3>
              <p>Post</p>
            </div>
            <div className="card-back">
              <h3>Name</h3>
              <p>Post</p>
              <p>Lorem ipsum dolor sit amet consectetur.</p>
              <a href="#" className="linkedin-icon">
                <FontAwesomeIcon icon={faLinkedinIn} />
              </a>
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div className="team-card reveal reveal-right">
          <div className="card-inner">
            <div className="card-front">
              <img src="/quimicaLogo.png" alt="Member" />
              <h3>Name</h3>
              <p>Post</p>
            </div>
            <div className="card-back">
              <h3>Name</h3>
              <p>Post</p>
              <p>Lorem ipsum dolor sit amet consectetur.</p>
              <a href="#" className="linkedin-icon">
                <FontAwesomeIcon icon={faLinkedinIn} />
              </a>
            </div>
          </div>
        </div>

        {/* Card 3 */}
        <div className="team-card reveal reveal-left">
          <div className="card-inner">
            <div className="card-front">
              <img src="/quimicaLogo.png" alt="Member" />
              <h3>Name</h3>
              <p>Post</p>
            </div>
            <div className="card-back">
              <h3>Name</h3>
              <p>Post</p>
              <p>Lorem ipsum dolor sit amet consectetur.</p>
              <a href="#" className="linkedin-icon">
                <FontAwesomeIcon icon={faLinkedinIn} />
              </a>
            </div>
          </div>
        </div>

        {/* Card 4 */}
        <div className="team-card reveal reveal-right">
          <div className="card-inner">
            <div className="card-front">
              <img src="/quimicaLogo.png" alt="Member" />
              <h3>Name</h3>
              <p>Post</p>
            </div>
            <div className="card-back">
              <h3>Name</h3>
              <p>Post</p>
              <p>Lorem ipsum dolor sit amet consectetur.</p>
              <a href="#" className="linkedin-icon">
                <FontAwesomeIcon icon={faLinkedinIn} />
              </a>
            </div>
          </div>
        </div>


        {/* Card 1 */}
        <div className="team-card reveal reveal-left">
          <div className="card-inner">
            <div className="card-front">
              <img src="/quimicaLogo.png" alt="Member" />
              <h3>Name</h3>
              <p>Post</p>
            </div>
            <div className="card-back">
              <h3>Name</h3>
              <p>Post</p>
              <p>Lorem ipsum dolor sit amet consectetur.</p>
              <a href="#" className="linkedin-icon">
                <FontAwesomeIcon icon={faLinkedinIn} />
              </a>
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div className="team-card reveal reveal-right">
          <div className="card-inner">
            <div className="card-front">
              <img src="/quimicaLogo.png" alt="Member" />
              <h3>Name</h3>
              <p>Post</p>
            </div>
            <div className="card-back">
              <h3>Name</h3>
              <p>Post</p>
              <p>Lorem ipsum dolor sit amet consectetur.</p>
              <a href="#" className="linkedin-icon">
                <FontAwesomeIcon icon={faLinkedinIn} />
              </a>
            </div>
          </div>
        </div>

        {/* Card 3 */}
        <div className="team-card reveal reveal-left">
          <div className="card-inner">
            <div className="card-front">
              <img src="/quimicaLogo.png" alt="Member" />
              <h3>Name</h3>
              <p>Post</p>
            </div>
            <div className="card-back">
              <h3>Name</h3>
              <p>Post</p>
              <p>Lorem ipsum dolor sit amet consectetur.</p>
              <a href="#" className="linkedin-icon">
                <FontAwesomeIcon icon={faLinkedinIn} />
              </a>
            </div>
          </div>
        </div>

        {/* Card 4 */}
        <div className="team-card reveal reveal-right">
          <div className="card-inner">
            <div className="card-front">
              <img src="/quimicaLogo.png" alt="Member" />
              <h3>Name</h3>
              <p>Post</p>
            </div>
            <div className="card-back">
              <h3>Name</h3>
              <p>Post</p>
              <p>Lorem ipsum dolor sit amet consectetur.</p>
              <a href="#" className="linkedin-icon">
                <FontAwesomeIcon icon={faLinkedinIn} />
              </a>
            </div>
          </div>
        </div>

      </section>

      {/* ================= FOOTER ================= */}
      <footer className="custom-footer">
        <div className="footer-top-bar"></div>

        <div className="footer-content">

          <div className="footer-left">
            <img
              src="/quimicaLogo.png"
              alt="QUIMICA Logo"
              className="footer-logo"
            />
            <h2>Chemical Engineering Society</h2>
            <p>Department of Chemical Engineering</p>
            <p>BIT Sindri, Dhanbad</p>
          </div>

          <div className="footer-center">
            <h3>Follow Us</h3>
            <div className="social-icons">
              <a href="#"><FontAwesomeIcon icon={faFacebookF} /></a>
              <a href="#"><FontAwesomeIcon icon={faLinkedinIn} /></a>
              <a href="#"><FontAwesomeIcon icon={faInstagram} /></a>
            </div>
          </div>

          <div className="footer-right">
            <h2>Contact Us</h2>
            <p>BIT Sindri</p>
            <p>Dhanbad, India - 721302</p>
            <p>Phone: +91-3222-255221</p>
          </div>

        </div>
      </footer>

    </div>
  );
};

export default Contact;