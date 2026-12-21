import { useState } from "react";
import "./App.css";
import Blogs from "./Blogs";
import Services from "./Services";
const sports = [
 
];

const initialForm = {
  name: "",
  phone: "",
  email: "",
  address: "",
  childAge: "",
  sport: "",
};

function App() {
  const [form, setForm] = useState(initialForm);
  const [message, setMessage] = useState("");

  // PAGE NAVIGATION
  const currentPath = window.location.pathname
    .replace(/\/+$/, "")
    .toLowerCase();

  // BLOGS PAGE
  if (currentPath === "/blogs") {
    return <Blogs />;
  }

  // SERVICES PAGE - IMPORTED FROM Services.jsx
  if (currentPath === "/services") {
    return <Services />;
  }

  // FORM CHANGE HANDLER
  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previousForm) => ({
      ...previousForm,
      [name]: value,
    }));

    setMessage("");
  };

  // FORM SUBMIT HANDLER
  const handleSubmit = (event) => {
    event.preventDefault();

    setMessage(
      "Thank you! Your enquiry has been received. Our team will contact you soon."
    );

    setForm(initialForm);
  };

  return (
    <div className="website">

      {/* NAVBAR */}
      <header className="navbar">
        <a className="brand" href="/">
          <img
            src="/fit-cubs-logo.png"
            alt="The Fit Cubs - Happy Hearts. Active Life."
            className="brand-logo"
          />
        </a>

        <nav className="nav-links">
          <a href="/">Home</a>
          <a href="/about">About</a>
          <a href="#programs">Programs</a>
          <a href="#contact">Contact</a>
          <a href="/blogs">Blogs</a>
          <a href="/services">Services</a>
        </nav>

        <a href="#contact" className="nav-button">
          Join Us <span>↗</span>
        </a>
      </header>

      <main>

        {/* HERO SECTION */}
        <section className="hero" id="home">
          <div className="hero-content">
            <h1>
              Little Champions.
              <br />
              <span>Big Dreams.</span>
            </h1>

            <p>
              Helping children discover their potential through fun,
              fitness and professional sports coaching.
            </p>

            <div className="hero-actions">
              <a href="#programs" className="primary-button">
                Explore Programs ↗
              </a>

              <a href="#about" className="secondary-button">
                Discover Our Story
              </a>
            </div>

            <div className="hero-note">
              <span>⭐</span>
              Building confidence, one game at a time.
            </div>
          </div>
        </section>


        {/* OUR IMPACT */}
        <section className="stats-section">
          <div className="stats-heading">
            <span className="section-label">
              OUR IMPACT
            </span>

            <h2>
              Growing Stronger, Together!
            </h2>

            <p>
              Building confidence, fitness and happy memories
              through sports and physical activities.
            </p>
          </div>

          <div className="stats-container">
            <div className="stat-card students-card">
              <div className="stat-icon">
                <span>🏆</span>
              </div>

              <h3>20,000+</h3>
              <h4>Happy Students</h4>

              <p>
                Inspiring children to learn, play and grow
                through sports and fitness.
              </p>
            </div>

            <div className="stat-card schools-card">
              <div className="stat-icon">
                <span>🏫</span>
              </div>

              <h3>60+</h3>
              <h4>Schools</h4>

              <p>
                Partnering with schools to encourage active
                and healthy lifestyles.
              </p>
            </div>
          </div>
        </section>

        {/* CONTACT / ENQUIRY FORM */}
        <section className="contact-section" id="contact">
          <div className="contact-heading">
            <span className="section-label">
              GET STARTED TODAY
            </span>

            <h2>
              Let's Find the Perfect Sport for Your Child!
            </h2>

            <p>
              Tell us a little about your child.
              Our team will contact you with more information.
            </p>
          </div>

          <div className="enquiry-card">
            <span className="form-tag">
              LET'S GET STARTED
            </span>

            <h2>
              Find the right sport for your child!
            </h2>

            <p>
              Share your details and our team will contact you.
            </p>

            <form onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                placeholder="Parent Name"
                value={form.name}
                onChange={handleChange}
                autoComplete="name"
                required
              />

              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={form.phone}
                onChange={handleChange}
                pattern="[0-9]{10}"
                title="Enter a 10-digit phone number"
                autoComplete="tel"
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={form.email}
                onChange={handleChange}
                autoComplete="email"
                required
              />

              <textarea
                name="address"
                placeholder="Enter Your Address"
                value={form.address}
                onChange={handleChange}
                rows="2"
                autoComplete="street-address"
                required
              />

              <input
                type="number"
                name="childAge"
                placeholder="Child's Age"
                value={form.childAge}
                onChange={handleChange}
                min="2"
                max="18"
                required
              />

              <select
                name="sport"
                value={form.sport}
                onChange={handleChange}
                required
              >
                <option value="">Choose a Sport</option>

                {sports.map((sport) => (
                  <option key={sport.name} value={sport.name}>
                    {sport.name}
                  </option>
                ))}
              </select>

              <button type="submit" className="submit-button">
                Submit Enquiry →
              </button>

              {message && (
                <p className="success-message" role="status">
                  {message}
                </p>
              )}
            </form>
          </div>
        </section>

        {/* GOOGLE MAP LOCATION */}
        <section className="location-section" id="location">
          <div className="location-heading">
            <span className="section-tag">
              FIND US
            </span>

            <h2>Visit The Fit Cubs</h2>

            <p>
              Come visit us and discover a fun-filled world
              of sports, fitness and learning for your child.
            </p>
          </div>

          <div className="location-container">
            <div className="location-details">
              <h3>Our Office Location</h3>

              <p>
                Find The Fit Cubs on Google Maps.
                Visit our location and get directions
                directly from your device.
              </p>

              <a
                href="https://www.google.com/maps/dir/?api=1&destination=12.90375,77.5734722"
                target="_blank"
                rel="noopener noreferrer"
                className="map-button"
              >
                Get Directions ↗
              </a>
            </div>

            <div className="location-map">
              <iframe
                title="The Fit Cubs Office Location"
                src="https://maps.google.com/maps?q=12.90375,77.5734722&z=17&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>

        {/* FINAL CALL TO ACTION */}
        <section className="final-cta">
          <h2>
            Ready to Get Your Little One Moving?
          </h2>

          <p>
            Let's make their sports journey exciting!
          </p>

          <a href="#contact" className="primary-button">
            Start Their Journey ↗
          </a>
        </section>

        {/* CONTACT INFORMATION */}
        <section className="contact-info-section" id="contact-details">
          <div className="contact-info-heading">
            <span className="section-label">
              LET'S CONNECT
            </span>

            <h2>Let's Get Your Little One Moving!</h2>

            <p>
              Every great sports journey starts with a conversation.
              We're here to help your child find their passion.
            </p>
          </div>

          <div className="contact-info-grid">
            <div className="contact-info-card">
              <span className="contact-info-icon">📞</span>
              <h3>Talk to Our Team</h3>
              <p>
                Have questions about our coaching programs?
                Our team is ready to help.
              </p>
              <a href="#contact">Call Us Today ↗</a>
            </div>

            <div className="contact-info-card">
              <span className="contact-info-icon">✉️</span>
              <h3>Email Support</h3>
              <p>
                Send us your questions and get the information
                you need.
              </p>
              <a href="#contact">Email Us ↗</a>
            </div>

            <div className="contact-info-card">
              <span className="contact-info-icon">📍</span>
              <h3>Visit Our Centre</h3>
              <p>
                Find our location and plan your visit
                with your family.
              </p>
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=12.90375,77.5734722"
                target="_blank"
                rel="noopener noreferrer"
              >
                Get Directions ↗
              </a>
            </div>

            <div className="contact-info-card">
              <span className="contact-info-icon">💬</span>
              <h3>Online Enquiry</h3>
              <p>
                Tell us about your child's interests
                and preferred sports.
              </p>
              <a href="#contact">Enquire Now ↗</a>
            </div>
          </div>

          <div className="contact-info-banner">
            <h2>Happy Hearts. Active Life.</h2>
            <p>
              Let's play, learn, grow and shine together!
            </p>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="footer">
        <a className="brand footer-brand" href="/">
          <img
            src="/fit-cubs-logo.png"
            alt="The Fit Cubs - Happy Hearts. Active Life."
            className="brand-logo"
          />
        </a>

        <p>
          © {new Date().getFullYear()} The Fit Cubs.
          All rights reserved.
        </p>
      </footer>
    </div>
  );
}

export default App;
