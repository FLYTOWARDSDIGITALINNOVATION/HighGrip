import API_BASE_URL from "../apiConfig";
import React, { useState, useEffect } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Globe,
  Send,
} from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaWhatsapp,
} from "react-icons/fa";
import "./Contact.css";
import Header from "../components/Header";
import Footer from "../components/Footer";

const Contact = () => {
  useEffect(() => {
    document.title = "Get in Touch With a Grip Socks Manufacturer";

    const setMeta = (attr, key, content) => {
      let el = document.querySelector(`meta[${attr}="${key}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    setMeta("name", "description", "Need grip socks for your business or customers? Connect with HighGrip Socks to discuss product options, bulk orders and pricing.");
    setMeta("name", "robots", "index, follow");
    setMeta("property", "og:type", "website");
    setMeta("property", "og:site_name", "High Grip Socks");
    setMeta("property", "og:title", "Get in Touch With a Grip Socks Manufacturer");
    setMeta("property", "og:description", "Need grip socks for your business or customers? Connect with HighGrip Socks to discuss product options, bulk orders and pricing.");
    setMeta("property", "og:url", "https://highgripsocks.com/contact");
    setMeta("property", "og:image", "https://highgripsocks.com/highgrip-header-logo.png");
    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", "Get in Touch With a Grip Socks Manufacturer");
    setMeta("name", "twitter:description", "Need grip socks for your business or customers? Connect with HighGrip Socks to discuss product options, bulk orders and pricing.");
    setMeta("name", "twitter:image", "https://highgripsocks.com/highgrip-header-logo.png");

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", "https://highgripsocks.com/contact");

    let ldJson = document.querySelector('script[type="application/ld+json"]');
    if (!ldJson) {
      ldJson = document.createElement("script");
      ldJson.setAttribute("type", "application/ld+json");
      document.head.appendChild(ldJson);
    }
    ldJson.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://highgripsocks.com/#organization",
          name: "High Grip Socks",
          alternateName: "High Grip Socks Company",
          url: "https://highgripsocks.com/",
          logo: {
            "@type": "ImageObject",
            "@id": "https://highgripsocks.com/#logo",
            url: "https://highgripsocks.com/highgrip-header-logo.png",
            contentUrl: "https://highgripsocks.com/highgrip-header-logo.png",
            caption: "High Grip Socks Company",
          },
          email: "info@highgripsox.com",
          telephone: "+91 86068 17667",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Lakshmi Textile, Shed No. 9, SIDCO Colony, Madurai Main Road",
            addressLocality: "Theni",
            addressRegion: "Tamil Nadu",
            addressCountry: "IN",
          },
          contactPoint: {
            "@type": "ContactPoint",
            contactType: "sales",
            telephone: "+91 86068 17667",
            email: "info@highgripsox.com",
            availableLanguage: ["en"],
          },
          areaServed: [{ "@type": "Place", name: "Tamil Nadu" }],
          knowsAbout: [
            "Ankle Socks - Half Terry",
            "Ankle Socks - Full Terry",
            "Full Length Socks",
            "Full Length Socks - Half Terry",
            "Full Length Socks - Full Terry",
            "Hero Socks - Knee Length",
            "Footi Socks",
            "Medical Socks - Printing",
            "High Grip - Printing",
            "Leg Cup",
            "Hand Cup",
          ],
        },
        {
          "@type": "WebSite",
          "@id": "https://highgripsocks.com/#website",
          url: "https://highgripsocks.com/",
          name: "High Grip Socks",
          publisher: { "@id": "https://highgripsocks.com/#organization" },
        },
        {
          "@type": "ContactPage",
          "@id": "https://highgripsocks.com/contact#webpage",
          url: "https://highgripsocks.com/contact",
          name: "Get in Touch With a Grip Socks Manufacturer",
          description: "Need grip socks for your business or customers? Connect with HighGrip Socks to discuss product options, bulk orders and pricing.",
          inLanguage: "en",
          isPartOf: { "@id": "https://highgripsocks.com/#website" },
          about: { "@id": "https://highgripsocks.com/#organization" },
          breadcrumb: { "@id": "https://highgripsocks.com/contact#breadcrumb" },
        },
        {
          "@type": "BreadcrumbList",
          "@id": "https://highgripsocks.com/contact#breadcrumb",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://highgripsocks.com/" },
            { "@type": "ListItem", position: 2, name: "Contact Grip Socks Manufacturer", item: "https://highgripsocks.com/contact" },
          ],
        },
      ],
    });
  }, []);

  const user = JSON.parse(localStorage.getItem("user") || "null");

  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: "", text: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: "", text: "" });

    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus({
        type: "error",
        text: "Please fill in your name, email, and message.",
      });
      return;
    }

    const formattedMessage = subject.trim()
      ? `[${subject.trim()}] ${message.trim()}`
      : message.trim();

    setSubmitting(true);
    try {
      const res = await fetch(`${API_BASE_URL}/support`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userName: name.trim(),
          userEmail: email.trim(),
          message: formattedMessage,
        }),
      });

      if (res.ok) {
        setStatus({
          type: "success",
          text: "Message sent successfully! Our team will get back to you shortly.",
        });
        setSubject("");
        setMessage("");
      } else {
        setStatus({
          type: "error",
          text: "Failed to send message. Please try again.",
        });
      }
    } catch (err) {
      console.error("Error sending message:", err);
      setStatus({
        type: "error",
        text: "Unable to reach the server right now. Please try again later.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="contact-page">
      <Header />

      <section className="contact-hero">
        <h1>Contact Us</h1>
        <p>
          We&apos;re here to help you find your perfect fit. Reach out to us for
          any inquiries about our high-grip collection.
        </p>
      </section>

      <div className="contact-container">
        {/* LEFT SIDE: GENERAL INFORMATION */}
        <aside className="contact-info-panel">
          <div className="info-panel-header">
            <span className="panel-eyebrow">Get In Touch</span>
            <h2>General Information</h2>
            <p>
              Got questions or need help choosing the right grip? Reach out
              directly through any of the channels below.
            </p>
          </div>

          <div className="info-list">
            <div className="info-row">
              <div className="icon-wrapper">
                <MapPin size={20} />
              </div>
              <div className="info-row-body">
                <h4>Address</h4>
                <p>
                  <strong>Highgrip</strong>
                  <br />
                  Lakshmi Textile, Shed no 9,
                  <br />
                  SIDCO colony, Madurai main road,
                  <br />
                  Theni, Tamil Nadu, 625531
                </p>
              </div>
            </div>

            <a href="tel:+918606817667" className="info-row info-row-link">
              <div className="icon-wrapper">
                <Phone size={20} />
              </div>
              <div className="info-row-body">
                <h4>Call Us</h4>
                <p>+91 86068 17667</p>
              </div>
            </a>

            <a
              href="mailto:info@highgripsox.com"
              className="info-row info-row-link"
            >
              <div className="icon-wrapper">
                <Mail size={20} />
              </div>
              <div className="info-row-body">
                <h4>Email</h4>
                <p>info@highgripsox.com</p>
              </div>
            </a>

            <div className="info-row">
              <div className="icon-wrapper">
                <Globe size={20} />
              </div>
              <div className="info-row-body">
                <h4>Social</h4>
                <div className="social-icons">
                  <a
                    href="https://www.instagram.com/"
                    target="_blank"
                    rel="noreferrer"
                    className="social-pill instagram"
                    aria-label="Highgrip on Instagram"
                    title="Instagram"
                  >
                    <FaInstagram size={18} />
                  </a>
                  <a
                    href="https://www.facebook.com/"
                    target="_blank"
                    rel="noreferrer"
                    className="social-pill facebook"
                    aria-label="Highgrip on Facebook"
                    title="Facebook"
                  >
                    <FaFacebookF size={17} />
                  </a>
                  <a
                    href="https://www.youtube.com/"
                    target="_blank"
                    rel="noreferrer"
                    className="social-pill youtube"
                    aria-label="Highgrip on YouTube"
                    title="YouTube"
                  >
                    <FaYoutube size={18} />
                  </a>
                  <a
                    href="https://wa.me/918606817667"
                    target="_blank"
                    rel="noreferrer"
                    className="social-pill whatsapp"
                    aria-label="Chat with Highgrip on WhatsApp"
                    title="WhatsApp"
                  >
                    <FaWhatsapp size={18} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* RIGHT SIDE: CONTACT FORM */}
        <section className="contact-form-card">
          <div className="form-card-header">
            <span className="panel-eyebrow">Send a Message</span>
            <h2>We&apos;d Love to Hear From You</h2>
            <p>
              Fill out the form below and our team will respond as soon as
              possible.
            </p>
          </div>

          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <div className="contact-form-row">
              <div className="contact-field">
                <label htmlFor="contact-name">Full Name</label>
                <input
                  id="contact-name"
                  type="text"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-email">Email Address</label>
                <input
                  id="contact-email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="contact-field">
              <label htmlFor="contact-subject">Subject (Optional)</label>
              <input
                id="contact-subject"
                type="text"
                placeholder="Order inquiry, sizing help, bulk order..."
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              />
            </div>

            <div className="contact-field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                rows={5}
                placeholder="Write your message here..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              />
            </div>

            {status.text && (
              <div className={`contact-status ${status.type}`} role="alert">
                {status.text}
              </div>
            )}

            <button
              type="submit"
              className="contact-submit-btn"
              disabled={submitting}
            >
              <Send size={16} />
              <span>{submitting ? "Sending..." : "Send Message"}</span>
            </button>
          </form>
        </section>
      </div>

      <Footer />
    </div>
  );
};

export default Contact;
