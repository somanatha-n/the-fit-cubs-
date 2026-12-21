
import React from "react";
import "./Services.css";

const services = [
  {
    icon: "🏏",
    name: "Cricket Coaching",
    description:
      "Develop batting, bowling, fielding and teamwork skills through fun and structured cricket coaching.",
  },
  {
    icon: "🏀",
    name: "Basketball Coaching",
    description:
      "Improve ball handling, coordination, confidence and basketball fundamentals.",
  },
  {
    icon: "⚽",
    name: "Football Coaching",
    description:
      "Learn passing, dribbling, ball control and teamwork while enjoying the beautiful game.",
  },
  {
    icon: "🤸",
    name: "Gymnastics",
    description:
      "Build flexibility, balance, strength and body coordination through exciting activities.",
  },
  {
    icon: "🏃",
    name: "Athletics",
    description:
      "Improve running, jumping, speed, stamina and overall physical fitness.",
  },
];

function Services() {
  return (
    <div className="services-page">

      {/* SPORTS PROGRAMS */}
      <section className="services-list">
        <div className="services-heading">
          <span>WHAT WE OFFER</span>

          <h2>
            Explore Our Sports Programs
          </h2>

          <p>
            Helping children stay active, confident and healthy
            through fun-filled sports experiences.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <article
              className="service-card"
              key={service.name}
            >
              <div className="service-icon">
                {service.icon}
              </div>

              <h3>{service.name}</h3>

              <p>{service.description}</p>

              <a href="/#contact">
                Enquire Now ↗
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="services-benefits">
        <div className="services-heading">
          <span>WHY THE FIT CUBS?</span>

          <h2>
            More Than Sports. A Foundation for Life.
          </h2>
        </div>

        <div className="benefits-grid">
          <div className="benefit-card">
            <span>💪</span>
            <h3>Physical Fitness</h3>
            <p>
              Encourage healthy habits, strength and active lifestyles.
            </p>
          </div>

          <div className="benefit-card">
            <span>🤝</span>
            <h3>Teamwork</h3>
            <p>
              Develop cooperation, friendship and sportsmanship.
            </p>
          </div>

          <div className="benefit-card">
            <span>🌟</span>
            <h3>Confidence</h3>
            <p>
              Help children discover their abilities and grow with confidence.
            </p>
          </div>
        </div>
      </section>

      {/* FINAL CALL TO ACTION */}
      <section className="services-cta">
        <h2>
          Ready to Discover Your Child's Potential?
        </h2>

        <p>
          Give your little champion the opportunity to play,
          learn and grow with The Fit Cubs.
        </p>

        <a href="/#contact">
          Join The Fit Cubs →
        </a>
      </section>

    </div>
  );
}

export default Services;
