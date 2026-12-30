import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaArrowRight,
  FaChevronLeft,
  FaChevronRight,
  FaFeatherAlt,
  FaShieldAlt,
  FaAward,
  FaSocks,
  FaCogs,
  FaBoxes,
} from 'react-icons/fa';
import Header from "../components/Header";
import Hero from "../components/Hero";
import CollectionGrid from "../components/CollectionGrid";
import ProductCard from "../components/ProductCard";
import Footer from "../components/Footer";
import API_BASE_URL from "../apiConfig";
import betterFitSocks from "../assets/better_fit_socks.png";

import "./HomePage.css";

const FAQ_ITEMS = [
  {
    q: "1. What are grip socks?",
    a: "Grip socks are socks with special patterns on the sole that help provide better grip on smooth surfaces. They are commonly used for yoga, Pilates, fitness and indoor activities.",
  },
  {
    q: "2. What types of socks do you manufacture?",
    a: "We manufacture different types of products, including yoga socks, compression sleeves, thigh-high socks, medical stockings, trampoline socks and ankle grip socks.",
  },
  {
    q: "3. Who can use HighGrip Socks?",
    a: "Our products are suitable for individuals, fitness centres, yoga studios, sports facilities, healthcare providers and retailers.",
  },
  {
    q: "4. What is the difference between regular socks and grip socks?",
    a: "Regular socks have a plain or standard sole, while grip socks have grip patterns on the bottom. These patterns help improve traction and reduce slipping.",
  },
  {
    q: "5. Do you accept bulk orders?",
    a: "Yes, we accept bulk order enquiries. Businesses and retailers can contact us to discuss their product and quantity requirements.",
  },
  {
    q: "6. How do I choose the right socks?",
    a: "You can choose socks based on your activity and requirements. Browse our product range to find a suitable option or contact our team for help.",
  },
  {
    q: "7. How can I know the price of your products?",
    a: "Product prices may vary depending on the type of socks and order quantity. Contact our team to enquire about pricing and availability.",
  },
  {
    q: "8. How can I place an order?",
    a: "You can browse our products and contact us with the product name and required quantity. Our team will help you with the next steps.",
  },
];

export default function Home() {
  const navigate = useNavigate();
  const [allProducts, setAllProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const newArrivalsRef = useRef(null);

  const scrollNewArrivals = (dir) => {
    if (!newArrivalsRef.current) return;
    newArrivalsRef.current.scrollBy({
      left: dir * 340,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    fetch(`${API_BASE_URL}/products`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        const list = Array.isArray(data) ? data : [];
        setAllProducts(list);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch products:", err);
        setLoading(false);
      });

    fetch(`${API_BASE_URL}/categories`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => setCategories(Array.isArray(data) ? data : []))
      .catch((err) => console.error("Failed to fetch categories", err));
  }, []);

  const newArrivalProducts = React.useMemo(() => {
    return allProducts.filter((p) => Boolean(p.isNewArrival));
  }, [allProducts]);

  return (
    <div className="home" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      <Header />
      <Hero />

      {/* --- SECTION 2: NEW ARRIVALS --- */}
      <section className="new-arrivals-section container">
        <div className="new-arrivals-header">
          <h2 className="new-arrivals-title">NEW ARRIVALS</h2>
          {newArrivalProducts.length > 4 && (
            <div className="new-arrivals-controls">
              <button
                type="button"
                className="na-scroll-btn"
                onClick={() => scrollNewArrivals(-1)}
                aria-label="Scroll new arrivals left"
              >
                <FaChevronLeft size={13} />
              </button>
              <button
                type="button"
                className="na-scroll-btn"
                onClick={() => scrollNewArrivals(1)}
                aria-label="Scroll new arrivals right"
              >
                <FaChevronRight size={13} />
              </button>
            </div>
          )}
        </div>

        {loading ? (
          <p className="new-arrivals-empty">Loading new arrivals...</p>
        ) : newArrivalProducts.length === 0 ? (
          <p className="new-arrivals-empty">No new arrivals added yet.</p>
        ) : (
          <div className="new-arrivals-grid" ref={newArrivalsRef}>
            {newArrivalProducts.map((product) => (
              <ProductCard key={product._id} product={product} variant="showcase" hideTag />
            ))}
          </div>
        )}
      </section>

      <CollectionGrid />

      {/* --- SECTION 4: CATEGORIES --- */}
      <section className="home-categories-section">
        <div className="home-categories-inner">
          <div className="home-categories-header">
            <h2 className="home-cat-title">Shop by Category</h2>
            <p className="home-cat-subtitle">
              Find the right grip and comfort engineered for every activity.
            </p>
          </div>

          <div className="home-categories-grid">
            {(categories.length > 0
              ? categories
              : [...new Set(allProducts.map((p) => p.category).filter(Boolean))].map(
                  (name) => ({ _id: name, name })
                )
            ).map((cat) => {
              const catProducts = allProducts.filter(
                (p) => (p.category || "").toLowerCase() === cat.name.toLowerCase()
              );
              const coverProduct = catProducts[0];

              return (
                <div
                  key={cat._id || cat.name}
                  className="home-category-card"
                  role="button"
                  tabIndex={0}
                  onClick={() => navigate(`/category/${encodeURIComponent(cat.name)}`)}
                  onKeyDown={(e) =>
                    e.key === "Enter" &&
                    navigate(`/category/${encodeURIComponent(cat.name)}`)
                  }
                >
                  <div className="home-category-img-wrap">
                    {coverProduct?.image ? (
                      <img
                        src={`${API_BASE_URL}${coverProduct.image}`}
                        alt={cat.name}
                        loading="lazy"
                      />
                    ) : (
                      <div className="home-category-fallback" />
                    )}
                    <div className="home-category-overlay" />
                  </div>
                  <div className="home-category-info">
                    <h3>{cat.name}</h3>
                    <span className="home-category-cta">
                      Explore <FaArrowRight size={11} />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* --- WHY CHOOSE HIGHGRIP SOCKS --- */}
      <section className="why-choose-section">
        <div className="why-choose-inner">
          <div className="why-choose-header">
            <h2 className="why-choose-title">Why Choose HighGrip Socks?</h2>
            <p className="why-choose-lead">
              At HighGrip Socks, we manufacture socks for different activities and everyday needs. We focus on providing comfortable products with good quality, proper finishing and reliable grip. Our aim is to offer products that meet the needs of both individual customers and businesses.
            </p>
          </div>

          <div className="why-choose-grid">
            <div className="why-choose-card">
              <span className="why-choose-num">1</span>
              <div className="why-choose-icon-wrap" aria-hidden="true">
                <FaFeatherAlt size={26} />
              </div>
              <h3>Comfortable to Wear</h3>
              <p>
                Our socks are designed to provide a comfortable fit and feel. They are suitable for different activities and everyday use.
              </p>
            </div>
            <div className="why-choose-card">
              <span className="why-choose-num">2</span>
              <div className="why-choose-icon-wrap" aria-hidden="true">
                <FaShieldAlt size={26} />
              </div>
              <h3>Better Grip</h3>
              <p>
                Our grip socks come with grip patterns on the sole to help reduce slipping on suitable surfaces during movement.
              </p>
            </div>
            <div className="why-choose-card">
              <span className="why-choose-num">3</span>
              <div className="why-choose-icon-wrap" aria-hidden="true">
                <FaAward size={26} />
              </div>
              <h3>Good Quality Materials</h3>
              <p>
                We carefully select materials to make socks that feel comfortable and meet our quality standards.
              </p>
            </div>
            <div className="why-choose-card">
              <span className="why-choose-num">4</span>
              <div className="why-choose-icon-wrap" aria-hidden="true">
                <FaSocks size={26} />
              </div>
              <h3>Wide Range of Products</h3>
              <p>
                We offer different types of socks, including yoga socks, ankle grip socks, trampoline socks, thigh-high socks and medical stockings.
              </p>
            </div>
            <div className="why-choose-card">
              <span className="why-choose-num">5</span>
              <div className="why-choose-icon-wrap" aria-hidden="true">
                <FaCogs size={26} />
              </div>
              <h3>Careful Manufacturing</h3>
              <p>
                We pay attention to every stage of manufacturing, from material selection to stitching and final product finishing.
              </p>
            </div>
            <div className="why-choose-card">
              <span className="why-choose-num">6</span>
              <div className="why-choose-icon-wrap" aria-hidden="true">
                <FaBoxes size={26} />
              </div>
              <h3>Support for Bulk Orders</h3>
              <p>
                We accept bulk order enquiries from retailers, fitness centres, healthcare providers and other businesses.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* --- PRE-FOOTER: YOUR FEET DESERVE A BETTER FIT --- */}
      <section className="better-fit-section">
        <div className="better-fit-inner">
          <div className="better-fit-copy">
            <h2 className="better-fit-headline">
              YOUR FEET DESERVE A <span>BETTER FIT!</span>
            </h2>
            <button
              type="button"
              className="better-fit-cta"
              onClick={() => navigate("/products")}
            >
              <span>Choose Your Comfort</span>
              <FaArrowRight size={13} />
            </button>
          </div>

          <div className="better-fit-visual">
            <div className="bf-pink-circle" aria-hidden="true" />
            <img
              src={betterFitSocks}
              alt="HighGrip non-skid ankle grip socks"
              className="bf-socks-img"
            />
          </div>
        </div>
      </section>

      {/* --- FAQ SECTION --- */}
      <section className="home-faq-section">
        <div className="home-faq-inner">
          <div className="home-faq-header">
            <h2 className="home-faq-title">
              Frequently Asked Questions About HighGrip Socks
            </h2>
            <p className="home-faq-lead">
              Here are some common questions about our products, their uses and the ordering process.
            </p>
          </div>

          <div className="home-faq-list">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={item.q}
                  className={`home-faq-item ${isOpen ? "is-open" : ""}`}
                >
                  <button
                    type="button"
                    className="home-faq-question"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                  >
                    <span>{item.q}</span>
                    <span className="home-faq-icon" aria-hidden="true">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="home-faq-answer">
                      <p>{item.a}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

