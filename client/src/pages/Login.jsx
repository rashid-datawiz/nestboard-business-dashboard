import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();
  const [email, setEmail] = useState("demo@nestboard.com");
  const [password, setPassword] = useState("demo123");
  const [err, setErr] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    try { await login(email, password); nav("/"); }
    catch { setErr("Invalid credentials"); }
  };

  return (
    <div className="login-wrap">
      <form className="login-card" onSubmit={submit}>
        <div className="logo-badge">N</div>
        <h1>NestBoard</h1>
        <p className="muted">Sign in to your business dashboard</p>
        <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" />
        {err && <span className="error">{err}</span>}
        <button>Sign In</button>
        <p className="muted small">Demo: demo@nestboard.com / demo123</p>
      </form>
    </div>
  );
}