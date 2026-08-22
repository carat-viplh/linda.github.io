import { projects } from "../data/projects.js";
import ProjectCard from "../components/ProjectCard.jsx";

export default function ProjectsPage() {
  return (
    <section>
      <header className="page-header">
        <h1>Projects.</h1>
        <p className="body-lg">Technical portfolio and AI-related capabilities.</p>
        <span className="seq-id code-sm">SEQ_ID: 9X44-P</span>
      </header>

      <div className="project-grid">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
