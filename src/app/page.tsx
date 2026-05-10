"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const listing = {
  name: "Tiny Hugs Family Day care",
  rating: "5.0",
  reviews: "3 reviews",
  address: "13 Nomad Rd, Kalkallo VIC 3064",
  phoneDisplay: "0403 425 555",
  phoneHref: "tel:0403425555",
  facebookHref: "https://www.facebook.com/share/1CsPtdpni6/",
  mapsUrl:
    "https://www.google.com/maps/place/Tiny+Hugs+Family+Day+care/@-37.51769,144.9589658,905m/data=!3m1!1e3!4m6!3m5!1s0x6ad7b35b9cfaf4c1:0x5bd224f9c2dd5109!8m2!3d-37.5194209!4d144.9614085!16s%2Fg%2F11y0jv8gbt?entry=ttu",
};

const pillars = [
  {
    title: "Calm, Home-Like Environment",
    text: "A gentle atmosphere where children settle confidently and feel emotionally secure through predictable routines.",
  },
  {
    title: "Meaningful Learning Through Play",
    text: "Daily exploration through stories, sensory experiences, creativity, and social play designed for early growth.",
  },
  {
    title: "Family-Centred Communication",
    text: "Clear, warm parent communication to keep home and care aligned around each child's needs and progress.",
  },
];

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07c0 6.03 4.39 11.03 10.13 11.93v-8.43H7.08v-3.5h3.05V9.41c0-3.04 1.79-4.72 4.53-4.72 1.31 0 2.68.24 2.68.24v2.98h-1.51c-1.49 0-1.95.93-1.95 1.88v2.26h3.32l-.53 3.5h-2.79V24C19.61 23.1 24 18.1 24 12.07z" fill="currentColor" />
    </svg>
  );
}

export default function Home() {
  return (
    <main className="thx-shell">
      <header className="thx-nav">
        <div className="thx-brand">Tiny Hugs</div>
        <nav>
          <a href="#about">About</a>
          <a href="#gallery">Gallery</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section className="thx-hero">
        <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
          <p className="thx-kicker">Family Day Care · Kalkallo, VIC</p>
          <h1>
            Where little learners
            <span> feel safe, seen, and inspired.</span>
          </h1>
          <p className="thx-lead">
            An intentionally calm and premium childcare experience designed around emotional safety,
            playful learning, and trusted family partnership.
          </p>
          <div className="thx-actions">
            <a className="thx-btn" href={listing.phoneHref}>Call {listing.phoneDisplay}</a>
            <a className="thx-btn thx-btn-soft" href={listing.mapsUrl} target="_blank" rel="noreferrer">View on Google Maps</a>
            <a className="thx-social" href={listing.facebookHref} target="_blank" rel="noreferrer" aria-label="Open Facebook page"><FacebookIcon /></a>
          </div>
          <div className="thx-meta">
            <span>{listing.rating} rating ({listing.reviews})</span>
            <span>{listing.address}</span>
          </div>
        </motion.div>

        <motion.figure
          className="thx-hero-image"
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.08 }}
        >
          <Image src="/images/hero-daycare.jpg" alt="Children in a warm and welcoming day care setting" fill priority sizes="(max-width: 980px) 100vw, 48vw" />
          <figcaption>{listing.name}</figcaption>
        </motion.figure>
      </section>

      <section id="about" className="thx-section">
        <div className="thx-section-head">
          <p className="thx-kicker">Our Approach</p>
          <h2>Less noise. More intention. Better care quality.</h2>
        </div>
        <div className="thx-pillar-grid">
          {pillars.map((item, i) => (
            <motion.article
              key={item.title}
              className="thx-pillar"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: i * 0.07 }}
            >
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="gallery" className="thx-section">
        <div className="thx-section-head">
          <p className="thx-kicker">Visual Atmosphere</p>
          <h2>A curated look at the kind of space families expect.</h2>
        </div>
        <div className="thx-gallery">
          {[
            ["/images/learning-table.jpg", "Learning spaces"],
            ["/images/creative-play.jpg", "Creative play"],
            ["/images/outdoor-play.jpg", "Outdoor time"],
            ["/images/family-trust.jpg", "Family confidence"],
          ].map(([src, label], i) => (
            <motion.figure
              key={src}
              className="thx-tile"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.05 }}
            >
              <Image src={src} alt={label} fill sizes="(max-width: 980px) 100vw, 25vw" />
              <figcaption>{label}</figcaption>
            </motion.figure>
          ))}
        </div>
      </section>

      <section id="contact" className="thx-cta">
        <div>
          <p className="thx-kicker">Next Step</p>
          <h3>Ready to enquire with confidence?</h3>
          <p>Call directly, or open the full listing to review the latest details and directions.</p>
        </div>
        <div className="thx-actions">
          <a className="thx-btn" href={listing.phoneHref}>Call Now</a>
          <a className="thx-btn thx-btn-soft" href={listing.mapsUrl} target="_blank" rel="noreferrer">Open Listing</a>
        </div>
      </section>
    </main>
  );
}
