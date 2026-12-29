import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaClipboardList,
  FaSocks,
  FaCheckCircle,
  FaCogs,
  FaShippingFast,
} from "react-icons/fa";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "./NonSlipSocksPage.css";
import yogaTealGrip from "../assets/grip_yoga_teal.jpg";
import tennisGrip from "../assets/grip_tennis.jpg";

const NonSlipSocksPage = () => {
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState(0);
  const [formData, setFormData] = useState({
    name: "",
    whatsapp: "",
    quantity: "",
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    document.title = "Non Slip Socks for Sports and Everyday Use HighGrip";
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement("meta");
      metaDesc.name = "description";
      document.head.appendChild(metaDesc);
    }
    metaDesc.content =
      "Slipping on smooth floors can affect your comfort and balance. Choose HighGrip non slip socks for better grip and comfort. Explore our range today.";
  }, []);

  useEffect(() => {
    const rows = document.querySelectorAll(".nss-tl-row");
    if (!rows.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    rows.forEach((row) => observer.observe(row));
    return () => observer.disconnect();
  }, []);

  const whyChooseItems = [
    {
      title: "Comfortable for Everyday Wear",
      desc: "Our non-slip socks are made for a comfortable fit, making them suitable for daily use, yoga sessions, workouts and indoor activities.",
    },
    {
      title: "Quality Materials and Finishing",
      desc: "We pay attention to the fabric, stitching and grip details to make sure our socks feel comfortable and have a neat finish.",
    },
    {
      title: "Trusted Manufacturing Quality",
      desc: "From the choice of materials to the finished pair, we take care at every stage of making our grip socks.",
    },
    {
      title: "Single and Bulk Orders for Businesses",
      desc: "We accept single and bulk orders. Whether you are buying for yourself or for your business, you can easily find the right non-slip socks for your needs.",
    },
  ];

  const productCards = [
    {
      title: "Pilates & Yoga Grip Socks",
      desc: "For studios, instructors, and daily mat practice",
      image: yogaTealGrip,
    },
    {
      title: "Sports & Fitness Grip Socks",
      desc: "For players, athletes, and active training",
      image: tennisGrip,
    },
    {
      title: "Trampoline & Indoor Park Socks",
      desc: "For bulk visitor use and safe indoor fun",
      image: yogaTealGrip,
    },
    {
      title: "Hospital & Everyday Care Socks",
      desc: "For clinics, care homes, and smooth floors",
      image: tennisGrip,
    },
  ];

  const processSteps = [
    {
      step: "1. Share Your Requirements",
      desc: "Tell us which type of non-slip socks you need, the quantity and how you plan to use them. Our team will review your requirements and help you with the next steps.",
    },
    {
      step: "2. Product Selection",
      desc: "Explore our range of grip socks and choose the products that suit your needs. We help you select the right styles based on your preferred use and requirements.",
    },
    {
      step: "3. Order Confirmation",
      desc: "Once you select your products, we confirm the quantity, pricing and other order details. You can review the information before confirming your order.",
    },
    {
      step: "4. Manufacturing and Quality Check",
      desc: "We prepare your order with attention to materials, stitching and grip quality. Each pair is checked for its overall finish before packing.",
    },
    {
      step: "5. Packing and Delivery",
      desc: "Your socks are packed carefully once the order is ready. We then arrange delivery to your location and share the relevant details.",
    },
  ];

  const testimonials = [
    {
      name: "Ananya R., Studio Owner",
      quote:
        "The grip quality and comfort are consistently great. Our yoga and Pilates members love wearing them every day.",
    },
    {
      name: "Karthik M., Sports Academy",
      quote:
        "Smooth bulk ordering experience and neat finishing on every pair. Reliable grip even during intense indoor drills.",
    },
    {
      name: "Priya S., Fitness & Rehab",
      quote:
        "Comfortable fit on smooth floors and great support from the HighGrip team from enquiry to final delivery.",
    },
  ];

  const faqList = [
    {
      q: "1. What are non-slip socks used for?",
      a: "Non slip socks have grip patterns on the soles that help reduce slipping on smooth indoor floors. They are commonly used for yoga, Pilates, sports and other indoor activities.",
    },
    {
      q: "2. How should I wash non-slip socks?",
      a: "Follow the washing instructions provided with the socks. Proper washing and care can help maintain the fabric and grip.",
    },
    {
      q: "3. How long does production and delivery take?",
      a: "Production and delivery time depend on the order quantity, design and delivery location. Our team will share the estimated timeline.",
    },
  ];

  const handleConnect = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.whatsapp.trim()) return;
    setSubmitted(true);
    const msg = encodeURIComponent(
      `Hi HighGrip, I have a question about Non Slip Socks.\nName: ${formData.name}\nWhatsApp: ${formData.whatsapp}\nRequired Quantity: ${formData.quantity || "Not specified"}`
    );
    window.open(`https://wa.me/919999999999?text=${msg}`, "_blank");
  };

  return (
    <div className="nss-page">
      <Header />

      {/* Section 1: Hero */}
      <section className="nss-hero">
        <div className="nss-container nss-hero-grid">
          <div className="nss-hero-content">
            <span className="nss-eyebrow">HighGrip Socks</span>
            <h1>Non Slip Socks for Better Grip and Everyday Comfort</h1>
            <p>
              Looking for quality non-slip socks for your business? HighGrip Socks offers a
              range of non-slip socks for yoga studios, sports clubs, fitness centres and
              hospitals. Our socks are designed to provide a better grip and comfort for
              everyday use.
            </p>
            <div className="nss-hero-actions">
              <button
                type="button"
                className="nss-btn nss-btn-primary"
                onClick={() => navigate("/products")}
              >
                Find Your Perfect Pair
              </button>
            </div>
          </div>
          <div className="nss-hero-media">
            <img src={yogaTealGrip} alt="HighGrip Non Slip Socks" />
          </div>
        </div>
      </section>

      {/* Section 2: Why Choose HighGrip Socks? */}
      <section className="nss-section nss-bg-light">
        <div className="nss-container">
          <div className="nss-section-header">
            <h2>Why Choose HighGrip Socks?</h2>
            <p>
              At HighGrip Socks, we focus on making non-slip socks that offer comfort, good
              grip and quality finishing. We provide quality socks for both individual
              customers and businesses.
            </p>
          </div>
          <div className="nss-grid-4">
            {whyChooseItems.map((item, idx) => (
              <div className="nss-card" key={idx}>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Explore Our Products */}
      <section className="nss-section">
        <div className="nss-container">
          <div className="nss-section-header">
            <span className="nss-eyebrow-dark">Explore Our Products</span>
            <h2>Find the Right Grip Socks for Your Needs</h2>
            <p>
              We make grip socks for different activities. Choose the right style for your
              Every day for Every Where.
            </p>
          </div>
          <div className="nss-grid-4">
            {productCards.map((prod, idx) => (
              <div
                className="nss-product-card"
                key={idx}
                onClick={() => navigate("/products")}
              >
                <div className="nss-product-img">
                  <img src={prod.image} alt={prod.title} />
                </div>
                <h3>{prod.title}</h3>
                <p>{prod.desc}</p>
              </div>
            ))}
          </div>
          <div className="nss-center-cta">
            <button
              type="button"
              className="nss-btn nss-btn-primary"
              onClick={() => navigate("/products")}
            >
              Explore Our Products
            </button>
          </div>
        </div>
      </section>

      {/* Section 4: How We Process Your Non Slip Socks Order */}
      <section className="nss-section nss-bg-light">
        <div className="nss-container">
          <div className="nss-section-header">
            <h2>How We Process Your Non Slip Socks Order</h2>
            <p>
              We follow a simple process to make ordering easy. From your first enquiry to
              final delivery, we keep you informed about your order at every stage.
            </p>
          </div>
          <div className="nss-process-timeline">
            {processSteps.map((item, idx) => {
              const stepNum = String(idx + 1).padStart(2, "0");
              const isEven = idx % 2 === 1;
              const cleanTitle = item.step.replace(/^\d+\.\s*/, "");
              const stepIcons = [
                <FaClipboardList key="1" size={24} />,
                <FaSocks key="2" size={24} />,
                <FaCheckCircle key="3" size={24} />,
                <FaCogs key="4" size={24} />,
                <FaShippingFast key="5" size={24} />,
              ];

              return (
                <div
                  className={`nss-tl-row ${isEven ? "is-right" : "is-left"} nss-tl-step-${idx + 1}`}
                  key={idx}
                >
                  <div className="nss-tl-pill-wrap">
                    <div className="nss-tl-pill">
                      <div className="nss-tl-pill-text">
                        <h3>{cleanTitle}</h3>
                        <p>{item.desc}</p>
                      </div>
                      <div className="nss-tl-icon-circle" aria-hidden="true">
                        {stepIcons[idx]}
                      </div>
                    </div>
                  </div>

                  <div className="nss-tl-center">
                    <span className="nss-tl-dot" aria-hidden="true" />
                  </div>

                  <div className="nss-tl-label-wrap">
                    <div className="nss-tl-step-label">
                      <span className="nss-tl-step-word">STEP</span>
                      <span className="nss-tl-step-num">{stepNum}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 5: What Our Customers Say */}
      <section className="nss-section">
        <div className="nss-container">
          <div className="nss-section-header">
            <h2>What Our Customers Say</h2>
          </div>
          <div className="nss-grid-3">
            {testimonials.map((t, idx) => (
              <div className="nss-testimonial-card" key={idx}>
                <h4>{t.name}</h4>
                <p>"{t.quote}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Looking for Quality Non Slip Socks? */}
      <section className="nss-banner">
        <div className="nss-container nss-banner-inner">
          <h2>Looking for Quality Non Slip Socks?</h2>
          <p>
            Tell us what you are looking for and how many pairs you need. Our team is here
            to help with product details and order enquiries.
          </p>
          <button
            type="button"
            className="nss-btn nss-btn-dark"
            onClick={() => navigate("/contact")}
          >
            Get in Touch
          </button>
        </div>
      </section>

      {/* Section 7: Frequently Asked Question */}
      <section className="nss-section">
        <div className="nss-container nss-faq-container">
          <div className="nss-section-header">
            <h2>Frequently Asked Question</h2>
            <p>
              Find answers to common questions about our non-slip socks, product options,
              quality and ordering.
            </p>
          </div>
          <div className="nss-faq-list">
            {faqList.map((item, idx) => (
              <div
                className={`nss-faq-item ${openFaq === idx ? "open" : ""}`}
                key={idx}
              >
                <button
                  type="button"
                  className="nss-faq-q"
                  onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                >
                  <span>{item.q}</span>
                  <span>{openFaq === idx ? "−" : "+"}</span>
                </button>
                {openFaq === idx && <div className="nss-faq-a">{item.a}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 8: Have Questions About Our Socks? */}
      <section className="nss-bottom-form">
        <div className="nss-container">
          <h2>Have Questions About Our Socks?</h2>
          <form className="nss-form-grid" onSubmit={handleConnect}>
            <div className="nss-field">
              <label>Name</label>
              <input
                type="text"
                placeholder="Your Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>
            <div className="nss-field">
              <label>WhatsApp Number</label>
              <input
                type="tel"
                placeholder="Your WhatsApp Number"
                value={formData.whatsapp}
                onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                required
              />
            </div>
            <div className="nss-field">
              <label>Required Quantity</label>
              <input
                type="text"
                placeholder="e.g. 50 pairs"
                value={formData.quantity}
                onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
              />
            </div>
            <div className="nss-form-submit">
              <button type="submit" className="nss-btn nss-btn-primary">
                Let's Connect
              </button>
            </div>
          </form>
          {submitted && (
            <p className="nss-form-success">
              Thank you! Opening WhatsApp to connect with our team.
            </p>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default NonSlipSocksPage;
