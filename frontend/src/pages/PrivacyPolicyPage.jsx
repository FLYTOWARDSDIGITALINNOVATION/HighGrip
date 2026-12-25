import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "./LegalPage.css";

const PrivacyPolicyPage = () => {
  return (
    <div className="legal-page">
      <Header />
      <main className="legal-container">
        <article className="legal-card">
          <h1 className="legal-title">Privacy Policy</h1>
          <p className="legal-effective-date">
            <strong>Effective Date:</strong> December 25, 2026
          </p>

          <p className="legal-intro">
            Welcome to Highgrip Socks. We respect your privacy and are committed
            to protecting the personal information of our customers. This
            Privacy Policy explains how we collect, use, store, and protect your
            information when you visit our website or purchase products from us.
          </p>

          <section className="legal-section">
            <h2>1. Information We Collect</h2>
            <p>
              When you use our website, we may collect the following
              information:
            </p>
            <ul>
              <li>
                <strong>Personal Information:</strong> Name, email address,
                phone number, and billing details.
              </li>
              <li>
                <strong>Shipping Information:</strong> Delivery address, city,
                state, postal code, and contact details.
              </li>
              <li>
                <strong>Payment Information:</strong> Payment transaction
                details processed through secure third-party payment gateways.
              </li>
              <li>
                <strong>Account Information:</strong> Login credentials and
                order history.
              </li>
              <li>
                <strong>Technical Information:</strong> IP address, browser
                type, device information, and website usage data.
              </li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>2. How We Use Your Information</h2>
            <p>We use the collected information to:</p>
            <ul>
              <li>Process and deliver customer orders.</li>
              <li>Manage payments and transactions.</li>
              <li>Provide order confirmations and delivery updates.</li>
              <li>Respond to customer enquiries and complaints.</li>
              <li>Improve our website, products, and shopping experience.</li>
              <li>
                Send promotional offers and product updates, where permitted.
              </li>
              <li>
                Prevent fraudulent transactions and maintain website security.
              </li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>3. Payment Security</h2>
            <p>
              All online payments are processed through secure third-party
              payment gateways. We do not directly store customers&apos; complete
              debit card, credit card, or banking credentials on our website.
            </p>
          </section>

          <section className="legal-section">
            <h2>4. Sharing of Information</h2>
            <p>
              We do not sell or rent customers&apos; personal information.
              However, we may share necessary information with:
            </p>
            <ul>
              <li>Payment gateway providers.</li>
              <li>Courier and logistics partners.</li>
              <li>Website hosting and technical service providers.</li>
              <li>Government or legal authorities when required by law.</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>5. Cookies</h2>
            <p>
              Our website may use cookies to improve website performance,
              remember customer preferences, understand visitor behaviour, and
              enhance the shopping experience.
            </p>
            <p>
              Customers can manage or disable cookies through their browser
              settings.
            </p>
          </section>

          <section className="legal-section">
            <h2>6. Data Security</h2>
            <p>
              We take reasonable technical and organisational measures to
              protect customer information from unauthorised access, misuse,
              alteration, or disclosure.
            </p>
          </section>

          <section className="legal-section">
            <h2>7. Customer Rights</h2>
            <p>
              Customers may request access to, correction of, or deletion of
              their personal information, subject to applicable legal
              requirements and necessary transaction records.
            </p>
          </section>

          <section className="legal-section">
            <h2>8. Policy Updates</h2>
            <p>
              We reserve the right to update this Privacy Policy whenever
              necessary. Any changes will be published on this page.
            </p>
          </section>

          <section className="legal-section">
            <h2>9. Contact Us</h2>
            <p>For privacy-related questions or concerns, contact us:</p>
            <div className="legal-contact-box">
              <p>
                <strong>Company Name:</strong> Highgrip Socks
              </p>
              <p>
                <strong>Email:</strong>{" "}
                <a href="mailto:info@highgripsox.com">info@highgripsox.com</a>
              </p>
              <p>
                <strong>Phone:</strong>{" "}
                <a href="tel:+918606817667">+91 86068 17667</a>
              </p>
              <p>
                <strong>Address:</strong> Lakshmi Textile, Shed No. 9, SIDCO
                Colony, Madurai Main Road, Theni, Tamil Nadu, 625531
              </p>
            </div>
          </section>
        </article>
      </main>
      <Footer />
    </div>
  );
};

export default PrivacyPolicyPage;
