import { Link } from "react-router-dom";

import codeoasis1 from "../../assets/projects/codeoasis1.png";
import codeoasis2 from "../../assets/projects/codeoasis2.png";
import linkPage from "../../assets/projects/linkPage.png";
import huss from "../../assets/projects/husshuss.png";
import cupboard1 from "../../assets/projects/cupboard1.png";
import cupboard2 from "../../assets/projects/cupboard2.png";

import "./NotebookProjects.css";

interface PolaroidProps {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
}

function Polaroid({
  src,
  alt,
  caption,
  className = "",
}: PolaroidProps) {
  return (
    <figure className={`polaroid ${className}`}>
      <span className="washi-tape" aria-hidden="true" />

      <img src={src} alt={alt} loading="lazy" />

      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

export default function NotebookProjects() {
  return (
    <div className="journal-spread">

      {/* LEFT PAGE */}
      <div className="journal-page journal-left">

        <div className="journal-page-header">
          <h2 className="journal-heading">
            Things I've built.
          </h2>

          <p className="journal-subheading">
            A collection of my project ♡
          </p>
        </div>

        <div className="journal-entries">

          {/* CODEOASIS */}
          <article className="journal-project codeoasis-entry">
            <div className="photo-stack">
              <Polaroid
                src={codeoasis2}
                alt="CodeOasis events calendar"
                className="photo-secondary"
              />

              <Polaroid
                src={codeoasis1}
                alt="CodeOasis user profile"
                caption="building community"
                className="tape-blue"
              />
            </div>

            <div className="journal-description">
              <span className="journal-project-number">
                01 / COMMUNITY
              </span>

              <h3>CodeOasis</h3>

              <p>
                A platform for CS students/ 
                developers to connect and grow.
              </p>

              <small>MERN Stack</small>
            </div>
          </article>

          {/* MARILINK */}
          <article className="journal-project marilink-entry">
            <div className="journal-description">
              <span className="journal-project-number">
                02 / PERSONAL
              </span>

              <h3>MariLink</h3>

              <p>
                My Moomin-inspired
                link-in-bio website.
              </p>

              <small>React · Vite</small>
            </div>

            <Polaroid
              src={linkPage}
              alt="My Moomin-inspired link page"
              caption="my little corner"
              className="tape-pink"
            />
          </article>

        </div>

        <span
          className="journal-sticker sticker-heart"
          aria-hidden="true"
        >
          ♡
        </span>
      </div>

      {/* RIGHT PAGE */}
      <div className="journal-page journal-right">

        <div
          className="journal-page-header journal-header-spacer"
          aria-hidden="true"
        />

        <div className="journal-entries">

          {/* CUPBOARD */}
          <article className="journal-project cupboard-entry">
            <div className="photo-stack">
              <Polaroid
                src={cupboard2}
                alt="Cupboard recipe collection"
                className="photo-secondary"
              />

              <Polaroid
                src={cupboard1}
                alt="Cupboard avatar customization"
                caption="a cozy little kitchen"
                className="tape-green"
              />
            </div>

            <div className="journal-description">
              <span className="journal-project-number">
                03 / LIFESTYLE
              </span>

              <h3>Cupboard</h3>

              <p>
                A digital kitchen for recipes,
                meal planning and pantry cabinet.
              </p>

              <small>React · Supabase</small>
            </div>
          </article>

          {/* HUSS HUSS HUSS */}
          <article className="journal-project huss-entry">
            <Polaroid
              src={huss}
              alt="Huss hand tracking game"
              caption="just for fun!"
              className="tape-yellow"
            />

            <div className="journal-description">
              <span className="journal-project-number">
                04 / EXPERIMENT
              </span>

              <h3>Huss Huss Huss!</h3>

              <p>
                An experiment with computer vision 
                , turning hand gestures into sound.
              </p>

              <small>React · MediaPipe</small>
            </div>
          </article>

        </div>

        <span
          className="journal-sticker sticker-flower"
          aria-hidden="true"
        >
          ✿
        </span>
      </div>
    </div>
  );
}

export function ExploreProjects() {
  return (
    <Link to="/projects" className="journal-explore">
      Explore all projects →
    </Link>
  );
}