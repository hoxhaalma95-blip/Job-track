import { useState } from "react";

function AiPanel({ job, onClose }) {
  const [description, setDescription] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function analyze() {
    setLoading(true);
    setError("");
    setResult(null);

    setTimeout(() => {
      setResult({
        summary:
          "Remote role building interfaces in React. The team wants someone comfortable with responsive CSS.",
        skills: ["React", "JavaScript", "CSS", "Git"],
        coverLetter:
          "Hi team,\n\nI'm excited to apply for this role. I build responsive interfaces with React and I'm growing fast.\n\nBest regards",
      });
      setLoading(false);
    }, 1500);
  }

  return (
    <aside className="panel" aria-label="AI helper">
      <div className="panel-head">
        <h2>AI helper</h2>
        <button className="cancel-btn" onClick={onClose}>Close</button>
      </div>
      <p className="company">{job.role} · {job.company}</p>

      <label htmlFor="jd" className="panel-label">Job description</label>
      <textarea
        id="jd"
        className="area"
        rows="6"
        placeholder="Paste the job description here"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button
        className="add-btn analyze-btn"
        onClick={analyze}
        disabled={loading || description.trim().length < 30}
      >
        {loading ? "Analyzing..." : "Analyze job"}
      </button>

      {error && <p className="error" role="alert">{error}</p>}

      {result && (
        <div aria-live="polite">
          <h3>Summary</h3>
          <p>{result.summary}</p>

          <h3>Key skills</h3>
          <div className="skills">
            {result.skills.map((skill) => (
              <span className="skill" key={skill}>{skill}</span>
            ))}
          </div>

          <h3>Cover letter draft</h3>
          <div className="letter">{result.coverLetter}</div>
        </div>
      )}
    </aside>
  );
}

export default AiPanel;