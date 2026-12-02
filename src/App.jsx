import { useState, useEffect } from "react";
import { initialJobs, STATUSES } from "./data";
import JobColumn from "./components/JobColumn";
import AddJobForm from "./components/AddJobForm";
import AiPanel from "./components/AiPanel";

const STORAGE_KEY = "jobtrack-jobs";

function loadJobs() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : initialJobs;
  } catch {
    return initialJobs;
  }
}

function App() {
  const [jobs, setJobs] = useState(loadJobs);
  const [showForm, setShowForm] = useState(false);
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(jobs));
  }, [jobs]);

  function addJob(newJob) {
    const job = { id: Date.now(), note: "Remote · added today", ...newJob };
    setJobs([...jobs, job]);
  }

  function deleteJob(id) {
    setJobs(jobs.filter((job) => job.id !== id));
  }
  const selectedJob = jobs.find((job) => job.id === selectedId);

  const visibleJobs = jobs.filter((job) => {
    const matchesStatus = filter === "All" || job.status === filter;
    const text = (job.role + " " + job.company).toLowerCase();
    const matchesQuery = text.includes(query.trim().toLowerCase());
    return matchesStatus && matchesQuery;
  });

  return (
    <div className="app">
      <header className="topbar">
        <strong>JobTrack</strong>
        <div className="search">
          <label htmlFor="q" className="sr">Search jobs</label>
          <input
            id="q"
            type="search"
            placeholder="Search company or role"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <button className="add-btn" onClick={() => setShowForm(true)}>
          + Add job
        </button>
      </header>

      <main className="wrap">
        <h1>My job search</h1>

        <div className="chips">
          {["All", ...STATUSES].map((name) => {
            const count =
              name === "All"
                ? jobs.length
                : jobs.filter((job) => job.status === name).length;
            return (
              <button
                key={name}
                className={filter === name ? "chip chip-on" : "chip"}
                aria-pressed={filter === name}
                onClick={() => setFilter(name)}
              >
                {name} {count}
              </button>
            );
          })}
        </div>

        {showForm && (
          <AddJobForm onAdd={addJob} onClose={() => setShowForm(false)} />
        )}

       <div className={selectedJob ? "layout with-panel" : "layout"}>
  <div className="board">
    {STATUSES.map((status) => (
      <JobColumn
        key={status}
        status={status}
        jobs={visibleJobs.filter((job) => job.status === status)}
        selectedId={selectedId}
        onSelect={setSelectedId}
        onDelete={deleteJob}
      />
    ))}
  </div>

  {selectedJob && (
    <AiPanel
      key={selectedJob.id}
      job={selectedJob}
      onClose={() => setSelectedId(null)}
    />
  )}
</div>
      </main>
    </div>
  );
}

export default App;