import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import notebookCover from "../../assets/notebook/notebook-cover.webp";
import notebookOpen from "../../assets/notebook/notebook-open.webp";

import NotebookProjects, {
  ExploreProjects,
} from "./NotebookProjects";

import "./Notebook.css";

gsap.registerPlugin(ScrollTrigger);

export default function Notebook() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const bookRef = useRef<HTMLDivElement>(null);
  const coverRef = useRef<HTMLDivElement>(null);
  const leftPageRef = useRef<HTMLDivElement>(null);

  const projectsRef = useRef<HTMLDivElement>(null);
  const exploreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 769px) and (prefers-reduced-motion: no-preference)",
      () => {
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "+=900",
            scrub: 1,
            pin: true,
            invalidateOnRefresh: true,
          },
        });

        timeline
          .fromTo(
            bookRef.current,
            { xPercent: -25 },
            { xPercent: 0, duration: 1 },
            0
          )
          .fromTo(
            coverRef.current,
            { rotationY: 0 },
            {
              rotationY: -180,
              duration: 1,
              ease: "none",
            },
            0
          )
          .fromTo(
            leftPageRef.current,
            { opacity: 0 },
            { opacity: 1, duration: 0.4 },
            0.6
          )

            // Move the cover behind the project content
            // once the notebook is fully open.
            .set(
            coverRef.current,
            { zIndex: 0 },
            1
            )

            // Reveal both journal pages
            .fromTo(
            projectsRef.current,
            { autoAlpha: 0 },
            {
                autoAlpha: 1,
                duration: 0.3,
                ease: "power1.out",
            },
            1
            )

            // Reveal the explore button
            .fromTo(
            exploreRef.current,
            {
                autoAlpha: 0,
                y: 15,
            },
            {
                autoAlpha: 1,
                y: 0,
                duration: 0.25,
                ease: "power1.out",
            },
            1.1
            );
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <div className="notebook-section" ref={sectionRef}>
      <div className="notebook-scene">
        <div className="notebook" ref={bookRef}>

          {/* Left paper */}
          <div
            className="notebook-left-page"
            ref={leftPageRef}
          >
            <img src={notebookOpen} alt="" />
          </div>

          {/* Right paper */}
          <div className="notebook-right-page">
            <img src={notebookOpen} alt="" />
          </div>

          {/* Project journal content */}
          <div
            className="notebook-projects-layer"
            ref={projectsRef}
          >
            <NotebookProjects />
          </div>

          {/* Rotating notebook cover */}
          <div className="notebook-cover" ref={coverRef}>
            <div className="notebook-cover-front">
              <img
                src={notebookCover}
                alt="Mari's personal notebook"
              />
            </div>

            <div className="notebook-cover-back">
              <img src={notebookOpen} alt="" />
            </div>
          </div>

        </div>

        {/* Explore more projects */}
        <div
          className="notebook-explore"
          ref={exploreRef}
        >
          <ExploreProjects />
        </div>
      </div>
    </div>
  );
}