import { useEffect, useState } from "react";
import { api } from "../api.js";

const empty = { title: "", description: "", contentUrl: "" };

export default function Contributor() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState(null);
  const [edit, setEdit] = useState(empty);
  const [error, setError] = useState("");
  const [note, setNote] = useState("");

  const load = async () => {
    try {
      setItems(await api("/api/submissions/my"));
    } catch (err) {
      setError(err.message);
    }
  };
  useEffect(() => {
    load();
  }, []);

  const create = async (e) => {
    e.preventDefault();
    setError("");
    setNote("");
    try {
      await api("/api/submissions", { method: "POST", body: form });
      setForm(empty);
      setNote("Entry submitted.");
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  const resubmit = async (id) => {
    setError("");
    setNote("");
    try {
      await api(`/api/submissions/${id}/resubmit`, { method: "PUT", body: edit });
      setEditId(null);
      setNote("Entry resubmitted.");
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <>
      <h2>Submit an entry</h2>
      <form className="card" onSubmit={create}>
        <input placeholder="Title" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
        <textarea placeholder="Description" required value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        <input placeholder="Content URL" required value={form.contentUrl} onChange={(e) => setForm({ ...form, contentUrl: e.target.value })} />
        <button>Submit entry</button>
      </form>
      {error && <p className="error">{error}</p>}
      {note && <p className="ok">{note}</p>}

      <h2>My submissions</h2>
      {items.length === 0 && <p className="hint">No entries yet. Submit your first one above.</p>}
      {items.map((s) => (
        <div className="card" key={s.id}>
          <div className="row">
            <strong>{s.title}</strong>
            <span className={`tag ${s.status}`}>{s.status}</span>
          </div>
          <p>{s.description}</p>
          <p className="hint">
            Resubmissions used: {s.resubmissionCount} of 2
            {s.reviewerComment ? ` · Reviewer: ${s.reviewerComment}` : ""}
          </p>
          {s.status === "REJECTED" && editId !== s.id && (
            <button
              onClick={() => {
                setEditId(s.id);
                setEdit({ title: s.title, description: s.description, contentUrl: s.contentUrl });
              }}
            >
              Resubmit
            </button>
          )}
          {editId === s.id && (
            <div className="edit">
              <input value={edit.title} onChange={(e) => setEdit({ ...edit, title: e.target.value })} />
              <textarea value={edit.description} onChange={(e) => setEdit({ ...edit, description: e.target.value })} />
              <input value={edit.contentUrl} onChange={(e) => setEdit({ ...edit, contentUrl: e.target.value })} />
              <button onClick={() => resubmit(s.id)}>Send resubmission</button>
              <button className="ghost" onClick={() => setEditId(null)}>Cancel</button>
            </div>
          )}
        </div>
      ))}
    </>
  );
}
