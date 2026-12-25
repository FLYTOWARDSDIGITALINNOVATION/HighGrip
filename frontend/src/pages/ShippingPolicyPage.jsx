import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "./LegalPage.css";

const ShippingPolicyPage = () => {
  return (
    <div className="legal-page">
      <Header />
      <main className="legal-container">
        <article className="legal-card">
          <h1 className="legal-title">Shipping &amp; Delivery Policy</h1>

          <p className="legal-intro">
            At Highgrip Socks, we aim to deliver our products safely and
            efficiently to customers across India.
          </p>

          <section className="legal-section">
            <h2>1. Shipping Locations</h2>
            <p>
              We currently offer delivery to serviceable locations across India
              through our courier and logistics partners.
            </p>
            <p>Delivery availability depends on the customer&apos;s PIN code.</p>
          </section>

          <section className="legal-section">
            <h2>2. Order Processing Time</h2>
            <ul>
              <li>
                Orders are generally processed within 1–3 business days after
                successful payment confirmation.
              </li>
              <li>
                Orders placed on Sundays or public holidays may be processed on
                the next working day.
              </li>
              <li>
                During promotional sales or high-demand periods, processing may
                take additional time.
              </li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>3. Delivery Timeline</h2>
            <p>Estimated delivery time:</p>
            <ul>
              <li>Major cities: 3–5 business days.</li>
              <li>Other locations: 5–7 business days.</li>
              <li>Remote locations: 7–10 business days.</li>
            </ul>
            <p>
              Delivery timelines are estimates and may vary depending on the
              delivery location and courier service.
            </p>
          </section>

          <section className="legal-section">
            <h2>4. Shipping Charges</h2>
            <p>
              Shipping charges, if applicable, will be displayed during checkout
              before the customer confirms the order.
            </p>
            <p>
              Free shipping may be offered on selected products or orders above
              a specified purchase value.
            </p>
          </section>

          <section className="legal-section">
            <h2>5. Order Tracking</h2>
            <p>
              Once the order is dispatched, customers will receive tracking
              information through email or SMS, where available.
            </p>
            <p>
              Customers can use the tracking details to check the delivery
              status.
            </p>
          </section>

          <section className="legal-section">
            <h2>6. Delivery Issues</h2>
            <p>
              If an order is delayed, lost, or marked as delivered but not
              received, customers should contact our support team.
            </p>
            <p>
              We will coordinate with the courier partner to investigate the
              issue.
            </p>
          </section>

          <section className="legal-section">
            <h2>7. Incorrect Delivery Address</h2>
            <p>
              Customers are responsible for providing accurate delivery
              information during checkout.
            </p>
            <p>
              If an incorrect address is provided, customers should contact us
              immediately before dispatch.
            </p>
            <p>
              We may not be able to modify the delivery address once the order
              has been shipped.
            </p>
          </section>

          <section className="legal-section">
            <h2>8. Damaged Products</h2>
            <p>
              If a product arrives damaged, customers should contact us within
              48 hours of delivery with photographs or videos of the package and
              product.
            </p>
            <p>
              Our team will review the complaint and provide an appropriate
              resolution.
            </p>
          </section>

          <section className="legal-section">
            <h2>9. Contact Information</h2>
            <p>For shipping and delivery enquiries:</p>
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

export default ShippingPolicyPage;
