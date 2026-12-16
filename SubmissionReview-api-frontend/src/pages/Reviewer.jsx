import { useEffect, useState } from "react";
import { api } from "../api.js";

export default function Reviewer() {
  const [items, setItems] = useState([]);
  const [comments, setComments] = useState({});
  const [error, setError] = useState("");

  const load = async () => {
    try {
      setItems(await api("/api/submissions"));
    } catch (err) {
      setError(err.message);
    }
  };
  useEffect(() => {
    load();
  }, []);

  const review = async (id, status) => {
    setError("");
    try {
      await api(`/api/submissions/${id}/review`, {
        method: "PATCH",
        body: { status, reviewerComment: comments[id] || "" },
      });
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <>
      <h2>All submissions</h2>
      {error && <p className="error">{error}</p>}
      {items.length === 0 && <p className="hint">No submissions yet.</p>}
      {items.map((s) => (
        <div className="card" key={s.id}>
          <div className="row">
            <strong>{s.title}</strong>
            <span className={`tag ${s.status}`}>{s.status}</span>
          </div>
          <p>{s.description}</p>
          <p className="hint">
            By {s.contributorName} ({s.contributorEmail}) · Resubmissions: {s.resubmissionCount}/2 ·{" "}
            <a href={s.contentUrl} target="_blank" rel="noreferrer">Open content</a>
          </p>
          {s.reviewerComment && <p className="hint">Comment: {s.reviewerComment}</p>}
          {s.status === "PENDING" && (
            <div className="edit">
              <input
                placeholder="Comment (optional)"
                value={comments[s.id] || ""}
                onChange={(e) => setComments({ ...comments, [s.id]: e.target.value })}
              />
              <button onClick={() => review(s.id, "APPROVED")}>Approve</button>
              <button className="danger" onClick={() => review(s.id, "REJECTED")}>Reject</button>
            </div>
          )}
        </div>
      ))}
    </>
  );
}
