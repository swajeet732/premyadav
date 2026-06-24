type AnimateJobCardProps = {
  title: string;
  description: string;
};

export function AnimateJobCard({ title, description }: AnimateJobCardProps) {
  return (
    <article className="project-card">
      <div className="project-card-top">
        <span className="project-badge">QA Excellence</span>
        <div className="project-dot" />
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
      <div className="project-footer">
        <span>Manual + Automation</span>
        <span>Stability</span>
      </div>
    </article>
  );
}
