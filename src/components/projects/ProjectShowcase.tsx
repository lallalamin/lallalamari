import Notebook from "./Notebook";
import "./ProjectShowcase.css";

export default function ProjectShowcase() {
  return (
    <section
      className="project-showcase"
      id="projects"
    >
      <div className="project-showcase-heading">
        <span>⊹*.★ / PROJECT JOURNAL</span>

        <h2>What I've been building.</h2>

        <p>Take a peek inside my notebook</p>
      </div>

      <Notebook />
    </section>
  );
}