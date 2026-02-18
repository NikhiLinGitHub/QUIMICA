import React, { useEffect } from "react";
import "../styles/ourTeam.css";
import { useNavigate } from "react-router-dom";

// ✅ FontAwesome
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFacebookF, faLinkedinIn, faInstagram } from "@fortawesome/free-brands-svg-icons";

const OurTeam = () => {

  const navigate = useNavigate();

  useEffect(() => {
      window.scrollTo(0, 0);
       }, []);


  const team = [
    {
      name: "KARTIK KUMAR",
      post: "PRESIDENT",
      batch: "2k22",
      image: "/assets/team/kartiksir.jpeg",
      linkedIn: "",
    },
    {
      name: "HARSHITA SETH",
      post: "VICE PRESIDENT",
      batch: "2k22",
      image: "/assets/team/harshitamam.jpeg",
      linkedIn: "",
    },
    {
      name: "SOURAV KUMAR",
      post: "VICE PRESIDENT",
      batch: "2k22",
      image: "/assets/team/souravsir.jpeg",
      linkedIn: "",
    },
    {
      name: "RAVI SHANKAR PRASAD",
      post: "SECRETARY",
      batch: "2k22",
      image: "/assets/team/ravisir2.jpeg",
      linkedIn: "",
    },
    {
      name: "DIKSHA",
      post: "JOINT SECRETARY",
      batch: "2k22",
      image: "/assets/team/dikshamam.jpeg",
      linkedIn: "",
    },
    {
      name: "NIDHISHREE MAHATO",
      post: "JOINT SECRETARY",
      batch: "2k22",
      image: "/assets/team/nidhimam.jpg",
      linkedIn: "",
    },
    {
      name: "KOMAL KUMARI",
      post: "SCHOLASTIC HEAD",
      batch: "2k22",
      image: "/assets/team/komalmam.jpeg",
      linkedIn: "",
    },
    {
      name: "RUDRANIL GANGULY",
      post: "SCHOLASTIC HEAD",
      batch: "2k22",
      image: "/assets/team/rudranilsir2.jpeg",
      linkedIn: "",
    },
    {
      name: "SAHITYA KUMAR",
      post: "TREASURER",
      batch: "2k22",
      image: "/assets/team/sahityasir.jpg",
      linkedIn: "",
    },
    {
      name: "AKASH NATH",
      post: "JOINT TREASURER",
      batch: "2k22",
      image: "/assets/team/akashsir.jpg",
      linkedIn: "",  
    },
    {
      name: "SOURAV OMONG",
      post: "JOINT TREASURER",
      batch: "2k22",
      image: "/assets/team/omangsir.jpeg",
      linkedIn: "",
    },
    {
      name: "HARSH GIRI",
      post: "TECHNICAL HEAD",
      batch: "2k22",
      image: "/assets/team/harshsir.jpg",
      linkedIn: "",
    },
    {
      name: "MANOJ MURMU",
      post: "DESIGN & CREATIVE HEAD",
      batch: "2k22",
      image: "/assets/team/kartiksir.jpg",
      linkedIn: "",
    },
    {
      name: "DEEPTI KUMARI",
      post: "ALUMNI & OUTREACH HEAD",
      batch: "2k22",
      image: "/assets/team/kartiksir.jpg",
      linkedIn: "",
    },
    {
      name: "DONA BHATTACHARJEE",
      post: "ALUMNI & OUTREACH HEAD",
      batch: "2k22",
      image: "/assets/team/donamam.jpg",
      linkedIn: "",
    },
    {
      name: "SAMRIDDHI SINGH",
      post: "PUBLIC RELATION OFFICER",
      batch: "2k22",
      image: "/assets/team/samriddhimam.jpg",
      linkedIn: "",
    },
    {
      name: "AASHI RANI",
      post: "JOINT PRO",
      batch: "2k22",
      image: "/assets/team/aashimam.jpg",
      linkedIn: "",
    },
    
  ]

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
        <h1>Our Team</h1>
        <p>Meet the dedicated members of QUIMICA</p>
      </section>

      {/* ================= TEAM CARDS ================= */}
      <section className="team-container">
        {/* Card 1 */}
        {team.map((team, idx) => (
        <div className="team-card reveal reveal-left" key={idx}>
          <div className="card-inner">
            <div className="card-front">
              <img src={team.image} alt="Member" />
            </div>
            <div className="card-back">
              <h3>{team.name}</h3>
              <p>{team.post}</p>
              <p>{team.batch}</p>
              <a href={team.linkedIn} className="linkedin-icon">
                <FontAwesomeIcon icon={faLinkedinIn} />
              </a>
            </div>
          </div>
          <h3>{team.name}</h3>
        </div>
        ))}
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

export default OurTeam;