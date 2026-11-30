import { useEffect, useState } from "react";
import { Link, Navigate, Route, Routes } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import { api } from "./api";

function AuthPage({ mode }) {
  const { login, register, user } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  if (user) return <Navigate to="/" />;
  async function submit(e) {
    e.preventDefault(); setError("");
    try { mode === "login" ? await login(form.email, form.password) : await register(form.name, form.email, form.password); }
    catch (err) { setError(err.message); }
  }
  return <section className="panel auth"><h2>{mode === "login" ? "Welcome back" : "Create your account"}</h2>
    <form onSubmit={submit}>
      {mode === "register" && <input placeholder="Full name" required value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/>}
      <input type="email" placeholder="Email" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/>
      <input type="password" minLength="8" placeholder="Password (8+ characters)" required value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/>
      <button>{mode === "login" ? "Login" : "Sign up"}</button>
    </form>{error && <p className="error">{error}</p>}
    <p>{mode === "login" ? "New here? " : "Already registered? "}<Link to={mode === "login" ? "/register" : "/login"}>{mode === "login" ? "Create account" : "Login"}</Link></p>
  </section>;
}

function Dashboard() {
  const { user } = useAuth();
  const [plans, setPlans] = useState([]);
  const [workouts, setWorkouts] = useState([]);
  const [activity, setActivity] = useState("");
  const [duration, setDuration] = useState(30);
  const [message, setMessage] = useState("");
  async function load() {
    try { setPlans(await api("/plans")); if (user) setWorkouts(await api("/workouts/logs")); } catch(e) { setMessage(e.message); }
  }
  useEffect(() => { load(); }, [user]);
  async function join(planId) {
    try { await api("/subscriptions", { method:"POST", body:JSON.stringify({ planId }) }); setMessage("Membership subscription created."); }
    catch(e) { setMessage(e.message); }
  }
  async function logWorkout(e) {
    e.preventDefault();
    try { await api("/workouts/logs", { method:"POST", body:JSON.stringify({ activity, durationMinutes:Number(duration) }) }); setActivity(""); setMessage("Workout saved."); load(); }
    catch(e) { setMessage(e.message); }
  }
  return <div className="stack">
    <section className="hero"><div><p className="eyebrow">YOUR FITNESS JOURNEY</p><h1>Train smart.<br/><span>Feel stronger.</span></h1><p>Track workouts, manage your membership and stay consistent.</p></div><div className="hero-mark">GF</div></section>
    {message && <p className="notice">{message}</p>}
    <section><div className="section-title"><div><p className="eyebrow">MEMBERSHIP</p><h2>Choose your plan</h2></div></div>
      <div className="cards">{plans.map(p=><article className="panel plan" key={p._id}><h3>{p.name}</h3><p>{p.description || "Build a consistent fitness routine."}</p><strong>₹{p.price}</strong><small>{p.durationDays} days</small>{user && <button onClick={()=>join(p._id)}>Select plan</button>}</article>)}
      {!plans.length && <p className="muted">No plans available yet. An admin can add plans through the API.</p>}</div>
    </section>
    {user && <section className="grid-two"><div className="panel"><p className="eyebrow">DAILY ACTIVITY</p><h2>Log a workout</h2><form onSubmit={logWorkout}><input placeholder="Activity (e.g. Walking)" required value={activity} onChange={e=>setActivity(e.target.value)}/><input type="number" min="1" value={duration} onChange={e=>setDuration(e.target.value)}/><button>Save workout</button></form></div>
    <div className="panel"><p className="eyebrow">RECENT SESSIONS</p><h2>Your workouts</h2>{workouts.slice(0,5).map(w=><div className="workout" key={w._id}><b>{w.activity}</b><span>{w.durationMinutes} min</span></div>)}{!workouts.length && <p className="muted">Your logged sessions will appear here.</p>}</div></section>}
  </div>;
}

function App() {
  const { user, logout } = useAuth();
  return <><header className="nav"><Link className="brand" to="/">GYM<span>FIT</span></Link><nav><Link to="/">Home</Link>{user ? <><span className="user">{user.name} · {user.role}</span><button className="secondary" onClick={logout}>Logout</button></> : <><Link to="/login">Login</Link><Link className="nav-cta" to="/register">Join now</Link></>}</nav></header>
    <main><Routes><Route path="/" element={<Dashboard/>}/><Route path="/login" element={<AuthPage mode="login"/>}/><Route path="/register" element={<AuthPage mode="register"/>}/><Route path="*" element={<Navigate to="/"/>}/></Routes></main>
    <footer>GYMFIT <span>·</span> Small steps. Strong habits.</footer></>;
}
export default App;
