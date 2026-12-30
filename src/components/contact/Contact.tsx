import paintingFrame from "../../assets/contact/paintingFrame.webp";
import normal from "../../assets/contact/normal.png";
import closing from "../../assets/contact/closing.png";

import "./Contact.css";

export default function Contact() {
  return (
    <section className="contact-section" id="contact">

      <div className="contact-intro">
        <span className="contact-eyebrow">
          ⊹₊ ⋆ / SAY HELLO
        </span>

        <h2>Let's connect.</h2>

        <p>
          Open to new ideas, collaborations, and conversations.
        </p>
      </div>

      <div className="contact-window">
        <div className="contact-moomin" aria-hidden="true">
          <img
            src={normal}
            className="moomin-normal"
            alt=""
          />
          <img
            src={closing}
            className="moomin-closing"
            alt=""
          />
        </div>

        <img
          src={paintingFrame}
          className="painting-frame"
          alt=""
        />

        <div className="contact-canvas">
          <h3 className="contact-heading">
            Thank you for visiting!
          </h3>

          <a
            className="contact-button"
            href="mailto:YOUR_EMAIL"
          >
            Say hello ↗
          </a>
        </div>
      </div>

    </section>
  );
}