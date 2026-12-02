function JobCard({ id, role, company, note, link, selected, onSelect, onDelete }) {
  return (
    <article className={selected ? "card card-on" : "card"}>
      <p className="role">{role}</p>
      <p className="company">{company}</p>
      <p className="note">{note}</p>
      {link && (
        <a href={link} target="_blank" rel="noreferrer">
          View job
        </a>
      )}
      <div className="card-actions">
        <button className="ai-btn" onClick={() => onSelect(id)}>
          AI help
        </button>
        <button
          className="delete-btn"
          onClick={() => onDelete(id)}
          aria-label={`Delete ${role} at ${company}`}
        >
          Delete
        </button>
      </div>
    </article>
  );
}

export default JobCard;