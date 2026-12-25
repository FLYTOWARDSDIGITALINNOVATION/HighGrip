import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "./LegalPage.css";

const TermsPage = () => {
  return (
    <div className="legal-page">
      <Header />
      <main className="legal-container">
        <article className="legal-card">
          <h1 className="legal-title">Terms &amp; Conditions</h1>

          <p className="legal-intro">
            Welcome to Highgrip Socks. By accessing or purchasing products
            through our website, you agree to the following Terms &amp;
            Conditions.
          </p>

          <section className="legal-section">
            <h2>1. General Information</h2>
            <p>
              This website is owned and operated by Highgrip Socks, a socks
              manufacturing and selling business.
            </p>
            <p>
              We manufacture and sell different varieties of socks, including
              casual socks, formal socks, sports socks, school socks, and other
              hosiery products.
            </p>
          </section>

          <section className="legal-section">
            <h2>2. Product Information</h2>
            <ul>
              <li>
                We make reasonable efforts to display accurate product
                descriptions, images, colours, sizes, and specifications.
              </li>
              <li>
                Actual product colours may slightly vary depending on screen
                settings.
              </li>
              <li>Product availability may change without prior notice.</li>
              <li>
                We reserve the right to modify product specifications when
                necessary.
              </li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>3. Pricing and Payments</h2>
            <ul>
              <li>All product prices will be displayed in Indian Rupees (INR).</li>
              <li>
                Applicable taxes and additional charges will be displayed during
                checkout.
              </li>
              <li>
                Customers must complete payment through the available payment
                options.
              </li>
              <li>
                We reserve the right to correct pricing errors and update product
                prices.
              </li>
              <li>
                Orders will be processed after successful payment confirmation,
                unless an alternative payment method is offered.
              </li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>4. Order Confirmation</h2>
            <p>
              Once an order is placed, customers will receive an order
              confirmation through email, SMS, or other available communication
              channels.
            </p>
            <p>
              We reserve the right to cancel an order in cases of incorrect
              pricing, product unavailability, suspected fraudulent activity, or
              other valid reasons.
            </p>
            <p>
              Any amount received for an order cancelled by us will be refunded
              through the appropriate payment method.
            </p>
          </section>

          <section className="legal-section">
            <h2>5. Shipping and Delivery</h2>
            <p>
              Products will be shipped to the address provided by the customer
              during checkout.
            </p>
            <p>
              Delivery timelines are estimates and may vary depending on the
              delivery location, courier availability, weather conditions, and
              other circumstances.
            </p>
          </section>

          <section className="legal-section">
            <h2>6. Returns and Refunds</h2>
            <p>
              Returns, replacements, refunds, and cancellations will be handled
              according to our Refund &amp; Cancellation Policy.
            </p>
            <p>
              Customers are requested to review the policy before placing an
              order.
            </p>
          </section>

          <section className="legal-section">
            <h2>7. Intellectual Property</h2>
            <p>
              All website content, including product images, logos,
              descriptions, graphics, designs, and other materials, belongs to
              Highgrip Socks or its respective owners.
            </p>
            <p>
              Unauthorised copying, reproduction, or distribution is prohibited.
            </p>
          </section>

          <section className="legal-section">
            <h2>8. User Responsibilities</h2>
            <p>Customers agree to:</p>
            <ul>
              <li>Provide accurate contact and delivery information.</li>
              <li>Use the website for lawful purposes.</li>
              <li>Avoid fraudulent orders or payment activities.</li>
              <li>
                Not misuse website content or attempt unauthorised access.
              </li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>9. Limitation of Liability</h2>
            <p>
              We are not responsible for delays caused by courier services,
              natural disasters, technical failures, or circumstances beyond our
              reasonable control.
            </p>
            <p>
              Nothing in these Terms &amp; Conditions limits rights or remedies
              available to consumers under applicable Indian law.
            </p>
          </section>

          <section className="legal-section">
            <h2>10. Governing Law</h2>
            <p>
              These Terms &amp; Conditions shall be governed by the laws of
              India. Any disputes shall be subject to the jurisdiction of the
              competent courts at Theni, Tamil Nadu, subject to applicable
              consumer protection laws.
            </p>
          </section>

          <section className="legal-section">
            <h2>11. Contact Information</h2>
            <p>For questions regarding these Terms &amp; Conditions:</p>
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
            </div>
          </section>
        </article>
      </main>
      <Footer />
    </div>
  );
};

export default TermsPage;
