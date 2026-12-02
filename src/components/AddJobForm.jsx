

import { useState } from "react";
import { STATUSES } from "../data";

function AddJobForm({ onAdd, onClose }) {
  const [role, setRole] = useState("");
  const [company, setCompany] = useState("");
  const [status, setStatus] = useState("Saved");


  function handleSubmit(event) {
    event.preventDefault();
    if (!role.trim() || !company.trim()) return;

    onAdd({ role: role.trim(), company: company.trim(), status });

    setRole("");
    setCompany("");
    setStatus("Saved");
    onClose();
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>Add job</h2>

      <label htmlFor="role">Role</label>
      <input id="role" value={role} onChange={(e) => setRole(e.target.value)} required />

      <label htmlFor="company">Company</label>
      <input id="company" value={company} onChange={(e) => setCompany(e.target.value)} required />

      <label htmlFor="status">Status</label>
      <select id="status" value={status} onChange={(e) => setStatus(e.target.value)}>
        {STATUSES.map((s) => (
          <option key={s} value={s}>{s}</option>
        ))}
      </select>


      <div className="form-actions">
        <button type="submit" className="add-btn">Save job</button>
        <button type="button" className="cancel-btn" onClick={onClose}>Cancel</button>
      </div>
    </form>
  );
}

export default AddJobForm;