import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api, saveSession } from "../api.js";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "CONTRIBUTOR" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const data = await api("/api/auth/register", { method: "POST", body: form });
      saveSession(data);
      navigate(data.role === "REVIEWER" ? "/reviewer" : "/contributor");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="auth">
      <h1>Create account</h1>
      <form onSubmit={submit}>
        <label>Name</label>
        <input required value={form.name} onChange={set("name")} />
        <label>Email</label>
        <input type="email" required value={form.email} onChange={set("email")} />
        <label>Password</label>
        <input type="password" required minLength={6} value={form.password} onChange={set("password")} />
        <label>Role</label>
        <select value={form.role} onChange={set("role")}>
          <option value="CONTRIBUTOR">Contributor</option>
          <option value="REVIEWER">Reviewer</option>
        </select>
        {error && <p className="error">{error}</p>}
        <button disabled={busy}>{busy ? "Creating..." : "Register"}</button>
      </form>
      <p>Already registered? <Link to="/login">Log in</Link></p>
    </div>
  );
}
