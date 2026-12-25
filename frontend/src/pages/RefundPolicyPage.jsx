import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "./LegalPage.css";

const RefundPolicyPage = () => {
  return (
    <div className="legal-page">
      <Header />
      <main className="legal-container">
        <article className="legal-card">
          <h1 className="legal-title">Refund &amp; Cancellation Policy</h1>

          <p className="legal-intro">
            At Highgrip Socks, customer satisfaction is important to us. We aim
            to provide quality socks and a smooth shopping experience. Please
            read our Refund &amp; Cancellation Policy carefully before placing an
            order.
          </p>

          <section className="legal-section">
            <h2>1. Order Cancellation</h2>
            <ul>
              <li>
                Customers can request cancellation before the order is
                dispatched.
              </li>
              <li>
                Once the order has been shipped, cancellation may not be
                possible.
              </li>
              <li>
                To request cancellation, customers must contact our customer
                support team with their order ID.
              </li>
              <li>
                If an order is cancelled successfully, the paid amount will be
                refunded through the original payment method.
              </li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>2. Return Eligibility</h2>
            <p>
              Customers may request a return or replacement under the following
              circumstances:
            </p>
            <ul>
              <li>Wrong product received.</li>
              <li>Damaged product received.</li>
              <li>Manufacturing defect identified.</li>
              <li>Product significantly different from the description.</li>
            </ul>
            <p>
              Return requests must be raised within{" "}
              <strong>7 days of receiving the product</strong>.
            </p>
          </section>

          <section className="legal-section">
            <h2>3. Product Return Conditions</h2>
            <p>To maintain hygiene and product quality:</p>
            <ul>
              <li>Socks must be unused, unwashed, and unworn.</li>
              <li>Original packaging and tags should be retained.</li>
              <li>
                Products showing signs of use, washing, or damage caused by the
                customer will not be eligible for return.
              </li>
              <li>
                Products with hygiene seals, where applicable, must remain
                unopened, except where the product is defective or incorrectly
                supplied.
              </li>
            </ul>
            <p>
              These conditions do not affect any mandatory consumer rights under
              applicable law.
            </p>
          </section>

          <section className="legal-section">
            <h2>4. Refund Process</h2>
            <p>
              Once the returned product is received and inspected, we will
              notify the customer about the refund approval or rejection.
            </p>
            <p>
              Approved refunds will be processed to the original payment method.
            </p>
            <p>
              The refund may take approximately{" "}
              <strong>5–10 business days</strong> after approval, depending on
              the bank or payment service provider.
            </p>
          </section>

          <section className="legal-section">
            <h2>5. Replacement Policy</h2>
            <p>
              If a customer receives a damaged, defective, or incorrect product,
              we may offer a replacement subject to product availability.
            </p>
            <p>
              If the replacement product is unavailable, an appropriate refund
              will be provided.
            </p>
          </section>

          <section className="legal-section">
            <h2>6. Non-Refundable Situations</h2>
            <p>Returns or refunds may not be accepted for:</p>
            <ul>
              <li>Used or washed socks.</li>
              <li>
                Products damaged due to improper handling by the customer.
              </li>
              <li>
                Products returned without original packaging, where required for
                verification.
              </li>
              <li>
                Change-of-mind requests after the applicable return period.
              </li>
            </ul>
            <p>
              This does not exclude remedies required under applicable consumer
              laws.
            </p>
          </section>

          <section className="legal-section">
            <h2>7. Refund for Cancelled Orders</h2>
            <p>
              If an order is cancelled before dispatch and the cancellation is
              approved, the amount paid will be refunded through the original
              payment method.
            </p>
          </section>

          <section className="legal-section">
            <h2>8. How to Request a Return or Refund</h2>
            <p>Customers can contact us with:</p>
            <ul>
              <li>Order ID.</li>
              <li>Registered phone number or email address.</li>
              <li>Reason for return or refund.</li>
              <li>Product photographs or videos, if applicable.</li>
            </ul>
            <div className="legal-contact-box">
              <p>
                <strong>Email:</strong>{" "}
                <a href="mailto:info@highgripsox.com">info@highgripsox.com</a>
              </p>
              <p>
                <strong>Phone:</strong>{" "}
                <a href="tel:+918606817667">+91 86068 17667</a>
              </p>
            </div>
            <p style={{ marginTop: "0.75rem" }}>
              <strong>Note:</strong> Return and refund requests will be reviewed
              by our customer support team in accordance with this policy and
              applicable laws.
            </p>
          </section>
        </article>
      </main>
      <Footer />
    </div>
  );
};

export default RefundPolicyPage;
