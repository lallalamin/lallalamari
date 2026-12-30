import { Link } from "react-router-dom";
import AsciiPortrait from "./AsciiPortrait";
import SpotlightText from "./SpotlightText";
import CodeIntroduction from "./CodeIntroduction";
import GreetingText from "./GreetingText";
import "./Hero.css";

export default function Hero() {
  return (
    <section className="portfolio-hero">
      <div className="hero-content">
        <GreetingText />

        <h1 className="hero-name">
          <SpotlightText text="mari." />
        </h1>

        <p className="hero-role">
          Software engineer / Creative maker
        </p>

        <CodeIntroduction />

        <div className="hero-actions">
          <Link to="/projects" className="hero-primary">
            Explore projects <span>→</span>
          </Link>

          <Link to="/about" className="hero-secondary">
            A little about me
          </Link>
        </div>
      </div>

      <div className="hero-portrait">
        <AsciiPortrait />
      </div>
    </section>
  );
}