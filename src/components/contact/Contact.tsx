
import { useEffect, useRef, useState } from "react";
import {
  Mail,
  MailOpen,
  ArrowUpRight,
} from "lucide-react";

import paintingFrame from "../../assets/contact/paintingFrame.webp";

import Character from "./Character";
import PaintCanvas from "./PaintCanvas";
import GradientFlowers from "./GradientFlowers";

import "./Contact.css";

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);

  const [visible, setVisible] = useState(false);
  const [emailHovered, setEmailHovered] = useState(false);
  const [emailFocused, setEmailFocused] = useState(false);

  const excited = emailHovered || emailFocused;

  // Entrance animation on scroll
  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    if (
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches ||
      !("IntersectionObserver" in window)
    ) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.15,
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="contact"
      className={`contact-section ${
        visible ? "contact-visible" : ""
      }`}
    >
      {/* Section introduction */}

      <div className="contact-intro">
        <span className="contact-eyebrow">
          ⊹₊ ⋆ / SAY HELLO
        </span>

        <h2>Let's connect.</h2>

        <p>
          Open to new ideas, collaborations,
          and conversations.
        </p>
      </div>

      <GradientFlowers />

      {/* Retro Paint window */}

      <div className="contact-window">

        {/* Interaction hint */}
        <div className="contact-hint">
            &gt;_ give him a pet !
        </div>
        <Character excited={excited} />

        <img
          src={paintingFrame}
          className="painting-frame"
          alt=""
          draggable={false}
        />

        {/* Interactive white canvas */}

        <div className="contact-canvas">
          <PaintCanvas />

          <div className="contact-content">
            <h3 className="contact-heading">
              Thank you for visiting!
            </h3>

            <a
              href="https://www.linkedin.com/in/mari-hirota/"
              target="_blank"
              className={`contact-button ${
                excited ? "is-excited" : ""
              }`}
              onPointerEnter={() =>
                setEmailHovered(true)
              }
              onPointerLeave={() =>
                setEmailHovered(false)
              }
              onFocus={() => setEmailFocused(true)}
              onBlur={() => setEmailFocused(false)}
            >
              {/* Animated envelope */}

              <span
                className="contact-mail-animation"
                aria-hidden="true"
              >
                <Mail
                  size={28}
                  strokeWidth={1.4}
                  className="mail-closed"
                />

                <MailOpen
                  size={28}
                  strokeWidth={1.4}
                  className="mail-open"
                />

                <span className="mail-heart">
                  ♥
                </span>
              </span>

              <span>Say hello</span>

              <ArrowUpRight
                size={13}
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
