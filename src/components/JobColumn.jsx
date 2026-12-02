import JobCard from "./JobCard";

function JobColumn({ status, jobs, selectedId, onSelect, onDelete }) {
  return (
    <section className="column">
      <h2>
        {status} <span className="count">{jobs.length}</span>
      </h2>
      {jobs.length === 0 && <p className="empty">No jobs here</p>}
      {jobs.map((job) => (
        <JobCard
          key={job.id}
          {...job}
          selected={job.id === selectedId}
          onSelect={onSelect}
          onDelete={onDelete}
        />
      ))}
    </section>
  );
}

export default JobColumn;