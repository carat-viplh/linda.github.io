export default function ProjectCard({ project }) {
  const isMagenta = project.tone === "magenta";

  return (
    <article className={`project-card ${isMagenta ? "is-magenta" : ""}`}>
      <div className="project-status">{project.status}</div>
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <div className="project-tags">
        {project.tags.map((tag) => (
          <span key={tag} className="tag">
            {tag}
          </span>
        ))}
      </div>
      <div className="card-corner" aria-hidden="true" />
    </article>
  );
}
