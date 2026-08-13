import React, { useEffect, useMemo, useState } from "react";

/*
  Lost & Found — Infinity Stones UI
  Drop this file in place of your current App.jsx.

  Demo authentication:
    Admin: admin@lostfound.local
    Password: Admin@123

  This version uses localStorage so login/signup/profile/admin changes work
  immediately without a backend. For production, replace the auth helpers
  with a real server/Firebase/Supabase/Auth API and never store passwords
  client-side.
*/

const STONES = {
  space: { label: "Space", icon: "✦", color: "#4A90E2", meaning: "Where it was lost or found" },
  mind: { label: "Mind", icon: "◈", color: "#F2C94C", meaning: "Identity and identifying details" },
  reality: { label: "Reality", icon: "◆", color: "#EF5B5B", meaning: "Appearance, color and condition" },
  power: { label: "Power", icon: "✺", color: "#A15DE0", meaning: "Value and high-priority items" },
  time: { label: "Time", icon: "◷", color: "#2ECC91", meaning: "When it was lost or found" },
  soul: { label: "Soul", icon: "●", color: "#F2954A", meaning: "Ownership and sentimental connection" },
};
const STONE_ORDER = Object.keys(STONES);

const seedUsers = [
  { id: "u_admin", name: "System Admin", email: "admin@lostfound.local", studentId: "ADMIN001", password: "Admin@123", role: "admin", active: true, points: 980 },
  { id: "u_rohan", name: "Rohan Verma", email: "rohan@example.com", studentId: "22BCS10234", password: "Rohan@123", role: "student", active: true, points: 240 },
  { id: "u_ananya", name: "Ananya Verma", email: "ananya@example.com", studentId: "22BCS10421", password: "Ananya@123", role: "student", active: true, points: 420 },
  { id: "u_sahil", name: "Sahil Kapoor", email: "sahil@example.com", studentId: "22BCS10192", password: "Sahil@123", role: "staff", active: true, points: 510 },
];

const seedLost = [
  { id: "LF-2026-001284", name: "Black Backpack", cat: "space", icon: "🎒", loc: "Library, 2nd Floor", date: "8 Aug 2026", status: "match", match: 92, ownerId: "u_ananya", desc: "Small tear on the front pocket zipper.", photos: [] },
  { id: "LF-2026-001291", name: "Boat Earbuds", cat: "power", icon: "🎧", loc: "Sports Complex", date: "7 Aug 2026", status: "verify", ownerId: "u_rohan", match: 78, desc: "Black wireless earbuds in a charging case.", photos: [] },
];

const seedFound = [
  { id: "FOUND-LF-2026-001284", name: "Black Backpack", cat: "space", icon: "🎒", loc: "Library, 2nd Floor", date: "8 Aug 2026", status: "matched", finder: "Sahil Kapoor", ownerId: "u_ananya", desc: "Black backpack.", photos: [] },
  { id: "FOUND-LF-2026-001295", name: "Grey Hoodie", cat: "reality", icon: "🧥", loc: "Auditorium", date: "8 Aug 2026", status: "unmatched", finder: "Karan Mehta", desc: "Grey hoodie with a small logo.", photos: [] },
  { id: "FOUND-LF-2026-001301", name: "College ID Card", cat: "mind", icon: "🪪", loc: "Sports Complex", date: "7 Aug 2026", status: "unmatched", finder: "Anonymous", desc: "College identification card.", photos: [] },
];

const seedClaims = [
  { id: "CLM-001", itemId: "LF-2026-001284", userId: "u_ananya", status: "pending", created: "8 Aug 2026", note: "Owner supplied private identifying details." },
  { id: "CLM-002", itemId: "LF-2026-001291", userId: "u_rohan", status: "pending", created: "7 Aug 2026", note: "Verification requested." },
];

const seedActivity = [
  { id: 1, text: "Black Backpack claim submitted", actor: "Ananya Verma", time: "2h ago" },
  { id: 2, text: "Grey Hoodie registered as found", actor: "Sahil Kapoor", time: "5h ago" },
  { id: 3, text: "College ID Card added to inventory", actor: "System", time: "1d ago" },
];

function read(key, fallback) {
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
  catch { return fallback; }
}
function write(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}
function uid(prefix = "ID") { return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`; }
function initials(name = "User") {
  return name.split(/\s+/).slice(0, 2).map(x => x[0]).join("").toUpperCase();
}
function stoneStyle(cat) {
  const s = STONES[cat] || STONES.space;
  return { "--stone": s.color };
}
function statusLabel(status) {
  return ({ lost: "Searching", match: "Match found", verify: "Verification", unmatched: "Unmatched", matched: "Matched", approved: "Approved", rejected: "Rejected", pending: "Pending" }[status] || status);
}

/* ---------------------------------- URL ROUTING ---------------------------------- */

const PAGE_TO_PATH = {
  home: "/dashboard",
  lost: "/lost",
  found: "/found",
  myitems: "/my-items",
  profile: "/profile",
  admin: "/admin",
};

const PATH_TO_PAGE = {
  "/": "home",
  "/dashboard": "home",
  "/lost": "lost",
  "/found": "found",
  "/my-items": "myitems",
  "/profile": "profile",
  "/admin": "admin",
};

function getPageFromUrl() {
  return PATH_TO_PAGE[window.location.pathname] || "home";
}

export default function App() {
  const [users, setUsers] = useState(() => read("lf_users", seedUsers));
  const [session, setSession] = useState(() => read("lf_session", null));
  const [lost, setLost] = useState(() => read("lf_lost", seedLost));
  const [found, setFound] = useState(() => read("lf_found", seedFound));
  const [claims, setClaims] = useState(() => read("lf_claims", seedClaims));
  const [activity, setActivity] = useState(() => read("lf_activity", seedActivity));
  const [page, setPage] = useState(getPageFromUrl());
  const [dark, setDark] = useState(() => read("lf_dark", true));
  const [modal, setModal] = useState(null);
  const [toast, setToast] = useState("");
  const [search, setSearch] = useState("");
  const [stone, setStone] = useState("all");

  useEffect(() => write("lf_users", users), [users]);
  useEffect(() => write("lf_lost", lost), [lost]);
  useEffect(() => write("lf_found", found), [found]);
  useEffect(() => write("lf_claims", claims), [claims]);
  useEffect(() => write("lf_activity", activity), [activity]);
  useEffect(() => write("lf_dark", dark), [dark]);
  useEffect(() => { if (session) write("lf_session", session); else localStorage.removeItem("lf_session"); }, [session]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 2800);
    return () => clearTimeout(t);
  }, [toast]);

  /* Keep the dashboard page synchronized with browser Back/Forward buttons. */
  useEffect(() => {
    const handlePopState = () => {
      setPage(getPageFromUrl());
      setModal(null);
      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const user = session ? users.find(u => u.id === session.userId && u.active !== false) : null;
  const isAdmin = user?.role === "admin";
  const isStaff = user?.role === "staff" || isAdmin;

  const notify = msg => setToast(msg);
  const logout = () => {
    setSession(null);
    setPage("home");
    setModal(null);
    window.history.replaceState({}, "", "/");
    notify("You have been safely logged out.");
  };

  const notify = msg => setToast(msg);

const logout = () => {
  setSession(null);
  setPage("home");
  setModal(null);
  window.history.replaceState({}, "", "/");
  notify("You have been safely logged out.");
};

// ADD THESE HERE
const filteredFound = useMemo(() => {
  const q = search.trim().toLowerCase();

  return found.filter(
    i =>
      (stone === "all" || i.cat === stone) &&
      (!q || `${i.name} ${i.id} ${i.loc}`.toLowerCase().includes(q))
  );
}, [found, search, stone]);

const filteredLost = useMemo(() => {
  const q = search.trim().toLowerCase();

  return lost.filter(
    i =>
      (stone === "all" || i.cat === stone) &&
      (!q || `${i.name} ${i.id} ${i.loc}`.toLowerCase().includes(q))
  );
}, [lost, search, stone]);

if (!user) {
  return (
    <AuthScreen
      users={users}
      setUsers={setUsers}
      setSession={setSession}
      dark={dark}
      setDark={setDark}
      notify={notify}
    />
  );
}

  if (!user) {
    return <AuthScreen users={users} setUsers={setUsers} setSession={setSession} dark={dark} setDark={setDark} notify={notify} />;
  }

  const go = p => {
    setPage(p);
    setModal(null);

    const path = PAGE_TO_PATH[p] || "/dashboard";
    window.history.pushState({}, "", path);

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const addActivity = (text, actor = user.name) => {
    setActivity(a => [{ id: Date.now(), text, actor, time: "just now" }, ...a].slice(0, 50));
  };

  const addLost = data => {
    const item = {
      id: uid("LF"), name: data.name || "Unnamed Item", cat: data.cat, icon: STONES[data.cat].icon,
      loc: data.loc || "Not specified", date: data.date || new Date().toLocaleDateString(),
      status: "lost", ownerId: user.id, desc: data.desc || "", photos: []
    };
    setLost(x => [item, ...x]);
    addActivity(`${item.name} reported as lost`);
    setModal({ type: "success", title: "Report submitted", item });
  };

  const addFound = data => {
    const item = {
      id: uid("FOUND-LF"), name: data.name || "Unnamed Item", cat: data.cat, icon: STONES[data.cat].icon,
      loc: data.loc || "Not specified", date: data.date || new Date().toLocaleDateString(),
      status: "unmatched", finder: data.finder || user.name, desc: data.desc || "", photos: []
    };
    setFound(x => [item, ...x]);
    addActivity(`${item.name} registered as found`);
    setModal(null);
    notify(`"${item.name}" has been added to the found inventory.`);
  };

  const submitClaim = item => {
    const existing = claims.find(c => c.itemId === item.id && c.userId === user.id && c.status === "pending");
    if (existing) return notify("You already have a pending claim for this item.");
    const claim = { id: uid("CLM"), itemId: item.id, userId: user.id, status: "pending", created: new Date().toLocaleDateString(), note: "Ownership verification requested." };
    setClaims(c => [claim, ...c]);
    setLost(x => x.map(i => i.id === item.id ? { ...i, status: "verify" } : i));
    addActivity(`${item.name} claim submitted`);
    setModal(null);
    notify("Claim submitted. The department will verify your ownership.");
  };

  const approveClaim = claim => {
    const item = lost.find(i => i.id === claim.itemId);
    setClaims(c => c.map(x => x.id === claim.id ? { ...x, status: "approved" } : x));
    setLost(x => x.map(i => i.id === claim.itemId ? { ...i, status: "approved" } : i));
    addActivity(`Claim ${claim.id} approved`);
    notify(`${item?.name || "Claim"} approved.`);
  };

  const rejectClaim = claim => {
    setClaims(c => c.map(x => x.id === claim.id ? { ...x, status: "rejected" } : x));
    setLost(x => x.map(i => i.id === claim.itemId ? { ...i, status: "lost" } : i));
    addActivity(`Claim ${claim.id} rejected`);
    notify("Claim rejected.");
  };

  const filteredFound = useMemo(() => {
    const q = search.trim().toLowerCase();
    return found.filter(i => (stone === "all" || i.cat === stone) &&
      (!q || `${i.name} ${i.id} ${i.loc}`.toLowerCase().includes(q)));
  }, [found, search, stone]);

  const filteredLost = useMemo(() => {
    const q = search.trim().toLowerCase();
    return lost.filter(i => (stone === "all" || i.cat === stone) &&
      (!q || `${i.name} ${i.id} ${i.loc}`.toLowerCase().includes(q)));
  }, [lost, search, stone]);

  const myLost = lost.filter(i => i.ownerId === user.id);
  const myClaims = claims.filter(c => c.userId === user.id);

  return (
    <div className={`lf-app ${dark ? "dark" : "light"}`}>
      <style>{CSS}</style>

      <aside className="sidebar">
        <div className="brand" onClick={() => go("home")}>
          <div className="brand-core"><span>✦</span></div>
          <div><b>LOST<span>&</span>FOUND</b><small>THE SIX STONES</small></div>
        </div>

        <div className="realm-label">YOUR REALM</div>
        <nav>
          {[
            ["home", "⌂", "Home"],
            ["lost", "⌕", "Lost Items"],
            ["found", "◈", "Found Items"],
            ["myitems", "◎", "My Items"],
            ["profile", "◉", "Profile"],
            ...(isStaff ? [["admin", "✺", "Admin Control"]] : [])
          ].map(([id, ic, label]) => (
            <button key={id} className={page === id ? "nav active" : "nav"} onClick={() => go(id)}>
              <span>{ic}</span>{label}
              {id === "admin" && <em>ADMIN</em>}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="mini-card" onClick={() => go("profile")}>
            <div className="avatar">{initials(user.name)}</div>
            <div><b>{user.name}</b><small>{user.role.toUpperCase()}</small></div>
          </div>
          <button className="theme-btn" onClick={() => setDark(d => !d)}>◐ <span>{dark ? "Light mode" : "Dark mode"}</span></button>
          <button className="logout" onClick={logout}>↪ <span>Logout</span></button>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div className="search">
            <span>⌕</span>
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search items, IDs, locations..." />
          </div>
          <button className="top-action" onClick={() => go("found")}>Found an item?</button>
          <button className="profile-chip" onClick={() => go("profile")}>
            <div className="avatar">{initials(user.name)}</div>
            <div><b>{user.name}</b><small>{user.studentId}</small></div>
            <span>⌄</span>
          </button>
        </header>

        {page === "home" && <Home go={go} stone={stone} setStone={setStone} found={found} lost={lost} />}
        {page === "lost" && <ItemsPage title="Lost Items" subtitle="Search reports and find the lead that brings an item home." items={filteredLost} type="lost" onOpen={setModal} stone={stone} setStone={setStone} />}
        {page === "found" && <ItemsPage title="Found Items" subtitle="Browse securely registered items waiting for their owners." items={filteredFound} type="found" onOpen={setModal} stone={stone} setStone={setStone} />}
        {page === "myitems" && <MyItems items={myLost} claims={myClaims} found={found} onOpen={setModal} />}
        {page === "profile" && <Profile user={user} lost={myLost} claims={myClaims} found={found} go={go} />}
        {page === "admin" && isStaff && <Admin users={users} setUsers={setUsers} lost={lost} found={found} claims={claims} activity={activity} approveClaim={approveClaim} rejectClaim={rejectClaim} setLost={setLost} setFound={setFound} addActivity={addActivity} notify={notify} isAdmin={isAdmin} />}

        <footer>© 2026 Lost & Found · Powered by the Six Stones · Secure campus recovery</footer>
      </main>

      {modal && (
        <Modal modal={modal} close={() => setModal(null)} addLost={addLost} addFound={addFound} submitClaim={submitClaim} user={user} approveClaim={approveClaim} />
      )}

      {toast && <div className="toast">✦ {toast}</div>}
    </div>
  );
}

function AuthScreen({ users, setUsers, setSession, dark, setDark, notify }) {
  const [mode, setMode] = useState(() => window.location.pathname === "/signup" ? "signup" : "login");

  const [form, setForm] = useState({
    name: "",
    email: "",
    studentId: "",
    password: "",
    confirm: ""
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const updateForm = (field, value) => {
    setForm(prev => ({
      ...prev,
      [field]: value
    }));

    setError("");
    setSuccess("");
  };

  const submit = (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    const email = form.email.trim().toLowerCase();

    // -------------------------
    // BASIC VALIDATION
    // -------------------------

    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (form.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    // =========================
    // LOGIN
    // =========================

    if (mode === "login") {

      const existingUser = users.find(
        u => u.email.toLowerCase() === email
      );

      if (!existingUser) {
        setError("No account exists with this email.");
        return;
      }

      if (existingUser.active === false) {
        setError("Your account has been disabled by an administrator.");
        return;
      }

      if (existingUser.password !== form.password) {
        setError("Incorrect password. Please try again.");
        return;
      }

      // LOGIN SUCCESS
      setSession({
        userId: existingUser.id
      });

      window.history.replaceState({}, "", "/dashboard");

      notify(`Welcome back, ${existingUser.name}!`);

      return;
    }

    // =========================
    // SIGNUP
    // =========================

    if (!form.name.trim()) {
      setError("Please enter your full name.");
      return;
    }

    if (!form.studentId.trim()) {
      setError("Please enter your student ID.");
      return;
    }

    if (form.password !== form.confirm) {
      setError("Passwords do not match.");
      return;
    }

    const alreadyExists = users.some(
      u => u.email.toLowerCase() === email
    );

    if (alreadyExists) {
      setError("An account with this email already exists.");
      return;
    }

    // CREATE NEW USER
    const newUser = {
      id: `U-${Date.now()}`,
      name: form.name.trim(),
      email: email,
      studentId: form.studentId.trim(),
      password: form.password,
      role: "student",
      active: true,
      points: 0
    };

    setUsers(prev => [
      ...prev,
      newUser
    ]);

    // IMPORTANT:
    // DO NOT automatically login.
    // Send user back to login page.

    setMode("login");
    window.history.replaceState({}, "", "/");

    setForm({
      name: "",
      email: email,
      studentId: "",
      password: "",
      confirm: ""
    });

    setSuccess(
      "Account created successfully! Please sign in with your new email and password."
    );
  };

  return (
    <div className={`auth ${dark ? "dark" : "light"}`}>
      <style>{CSS}</style>

      {/* SIX STONE ORBIT */}

      <div className="auth-orbit">

        {STONE_ORDER.map((key, index) => (
          <div
            key={key}
            className={`auth-stone s${index}`}
            style={stoneStyle(key)}
          >
            {STONES[key].icon}
          </div>
        ))}

        <div className="auth-core">
          ✦
        </div>

      </div>

      {/* AUTH CARD */}

      <div className="auth-card">

        <div className="auth-brand">

          <div className="brand-core">
            ✦
          </div>

          <div>
            <b>
              LOST<span>&</span>FOUND
            </b>

            <small>
              THE SIX STONES
            </small>
          </div>

        </div>

        <div className="eyebrow">
          SECURE CAMPUS RECOVERY
        </div>

        <h1>
          {mode === "login"
            ? "Enter the realm."
            : "Create your identity."}
        </h1>

        <p className="auth-sub">

          {mode === "login"
            ? "Sign in to recover what belongs to you."
            : "Join the recovery network and help return lost items."}

        </p>

        {/* SUCCESS MESSAGE */}

        {success && (
          <div className="success-message">
            ✓ {success}
          </div>
        )}

        <form onSubmit={submit}>

          {/* SIGNUP FIELDS */}

          {mode === "signup" && (
            <>
              <label>
                Full name

                <input
                  value={form.name}
                  onChange={e =>
                    updateForm("name", e.target.value)
                  }
                  placeholder="Rohan Verma"
                />
              </label>

              <label>
                Student ID

                <input
                  value={form.studentId}
                  onChange={e =>
                    updateForm("studentId", e.target.value)
                  }
                  placeholder="22BCS10234"
                />
              </label>
            </>
          )}

          {/* EMAIL */}

          <label>
            Email

            <input
              type="email"
              value={form.email}
              onChange={e =>
                updateForm("email", e.target.value)
              }
              placeholder="you@college.edu"
              autoComplete="email"
            />
          </label>

          {/* PASSWORD */}

          <label>
            Password

            <input
              type="password"
              value={form.password}
              onChange={e =>
                updateForm("password", e.target.value)
              }
              placeholder="Minimum 6 characters"
              autoComplete={
                mode === "login"
                  ? "current-password"
                  : "new-password"
              }
            />
          </label>

          {/* CONFIRM PASSWORD */}

          {mode === "signup" && (
            <label>
              Confirm password

              <input
                type="password"
                value={form.confirm}
                onChange={e =>
                  updateForm("confirm", e.target.value)
                }
                placeholder="Repeat your password"
                autoComplete="new-password"
              />
            </label>
          )}

          {/* ERROR */}

          {error && (
            <div className="error">
              ⚠ {error}
            </div>
          )}

          <button
            type="submit"
            className="primary big"
          >
            {mode === "login"
              ? "ENTER THE REALM →"
              : "CREATE ACCOUNT →"}
          </button>

        </form>

        {/* SWITCH LOGIN / SIGNUP */}

        <div className="switch-auth">

          {mode === "login" ? (
            <>
              New here?

              <button
                type="button"
                onClick={() => {
                  setMode("signup");
                  window.history.pushState({}, "", "/signup");
                  setError("");
                  setSuccess("");
                }}
              >
                Create an account
              </button>
            </>
          ) : (
            <>
              Already registered?

              <button
                type="button"
                onClick={() => {
                  setMode("login");
                  window.history.pushState({}, "", "/");
                  setError("");
                  setSuccess("");
                }}
              >
                Sign in
              </button>
            </>
          )}

        </div>

        {/* DEMO ADMIN */}

        <div className="demo-note">
          <b>Demo admin</b>
          <br />
          admin@lostfound.local · Admin@123
        </div>

        <button
          className="theme-link"
          type="button"
          onClick={() => setDark(d => !d)}
        >
          ◐ {dark ? "Use light mode" : "Use dark mode"}
        </button>

      </div>

    </div>
  );
}

function Home({ go, stone, setStone, found, lost }) {
  const counts = STONE_ORDER.map(k => ({ ...STONES[k], key: k, count: found.filter(x => x.cat === k).length + lost.filter(x => x.cat === k).length }));
  return (
    <section>
      <div className="hero">
        <div className="hero-copy">
          <div className="eyebrow">THE SIX-STONE RECOVERY NETWORK</div>
          <h1>Lost something?<br /><span>Let the right stone lead you home.</span></h1>
          <p>Report it. Match it. Verify it. Recover it. Six signals — Space, Mind, Reality, Power, Time and Soul — work together to make campus recovery feel effortless.</p>
          <div className="hero-buttons">
            <button className="primary" onClick={() => go("lost")}>⌕ I LOST SOMETHING</button>
            <button className="secondary" onClick={() => go("found")}>◈ I FOUND SOMETHING</button>
          </div>
          <div className="trust-row"><span>✓ Verified ownership</span><span>✓ Private claims</span><span>✓ Staff controlled</span></div>
        </div>
        <div className="infinity">
          <div className="ring ring1"></div><div className="ring ring2"></div>
          {STONE_ORDER.map((k, i) => <button key={k} className={`orb o${i}`} style={stoneStyle(k)} onClick={() => setStone(k)}>
            <span>{STONES[k].icon}</span><b>{STONES[k].label}</b>
          </button>)}
          <div className="core"><span>✦</span><small>RECOVER</small></div>
        </div>
      </div>

      <div className="metric-grid">
        <Metric icon="◇" value={lost.length} label="Active lost reports" />
        <Metric icon="◈" value={found.length} label="Found in inventory" />
        <Metric icon="✓" value="78%" label="Recovery rate" />
        <Metric icon="✦" value="6" label="Recovery signals" />
      </div>

      <div className="section-head"><div><div className="eyebrow">DISCOVER YOUR SIGNAL</div><h2>Explore the Six Stones</h2></div></div>
      <div className="stone-grid">
        {counts.map(s => <button key={s.key} className={`stone-card ${stone === s.key ? "selected" : ""}`} style={stoneStyle(s.key)} onClick={() => setStone(stone === s.key ? "all" : s.key)}>
          <div className="gem">{s.icon}</div><b>{s.label}</b><span>{s.meaning}</span><em>{s.count} records</em>
        </button>)}
      </div>

      <div className="workflow">
        <div className="eyebrow">HOW RECOVERY WORKS</div><h2>From lost to returned.</h2>
        <div className="steps">
          {[
            ["01", "Report", "Tell us what disappeared and where you last saw it."],
            ["02", "Match", "Browse registered items and potential matches."],
            ["03", "Verify", "Prove ownership using private details."],
            ["04", "Recover", "Staff approve the handover and close the case."]
          ].map(x => <div className="step" key={x[0]}><small>{x[0]}</small><h3>{x[1]}</h3><p>{x[2]}</p></div>)}
        </div>
      </div>
    </section>
  );
}

function Metric({ icon, value, label }) {
  return <div className="metric"><span>{icon}</span><div><b>{value}</b><small>{label}</small></div></div>;
}

function StoneBar({ stone, setStone }) {
  return <div className="stone-bar"><button className={stone === "all" ? "on" : ""} onClick={() => setStone("all")}>All</button>{STONE_ORDER.map(k => <button key={k} className={stone === k ? "on" : ""} style={stone === k ? stoneStyle(k) : {}} onClick={() => setStone(k)}>{STONES[k].icon} {STONES[k].label}</button>)}</div>;
}

function ItemsPage({ title, subtitle, items, type, onOpen, stone, setStone }) {
  return <section className="page-section">
    <div className="page-title"><div><div className="eyebrow">{type === "lost" ? "SEARCHING FOR OWNERS" : "WAITING TO BE CLAIMED"}</div><h1>{title}</h1><p>{subtitle}</p></div><div className="count-badge">{items.length} records</div></div>
    <StoneBar stone={stone} setStone={setStone} />
    <div className="item-grid">{items.map(i => <ItemCard key={i.id} item={i} onOpen={onOpen} type={type} />)}</div>
    {!items.length && <Empty text="No items match your search." />}
  </section>;
}

function ItemCard({ item, onOpen, type }) {
  return <button
    className="item-card"
    style={stoneStyle(item.cat)}
    onClick={() => onOpen({ type: "detail", item, itemType: type })}
  >
    <div className="item-visual">
      <div className="item-icon">{item.icon}</div>
      <span className="status">{statusLabel(item.status)}</span>
    </div>

    <div className="item-body">
      <div className="item-name">{item.name}</div>

      <div className="item-meta">
        ⌖ {item.loc}
      </div>

      <div className="item-meta">
        ◷ {item.date}
      </div>

      <div className="item-foot">
        <span>
          {STONES[item.cat].icon} {STONES[item.cat].label}
        </span>

        {item.match && <b>{item.match}% match</b>}
      </div>
    </div>
  </button>;
}

function MyItems({ items, claims, found, onOpen }) {
  return <section className="page-section"><div className="page-title"><div><div className="eyebrow">YOUR CASE FILE</div><h1>My Items</h1><p>Everything you have reported or claimed, in one place.</p></div></div>
    <div className="metric-grid"><Metric icon="⌕" value={items.length} label="My lost reports" /><Metric icon="✓" value={claims.filter(c => c.status === "approved").length} label="Approved claims" /><Metric icon="◷" value={claims.filter(c => c.status === "pending").length} label="Pending claims" /></div>
    <div className="item-grid">{items.map(i => <ItemCard key={i.id} item={i} onOpen={onOpen} type="lost" />)}</div>
    {!items.length && <Empty text="You haven't reported anything lost yet." />}
  </section>;
}

function Profile({ user, lost, claims, found, go }) {
  return <section className="page-section">
    <div className="profile-hero"><div className="profile-avatar">{initials(user.name)}</div><div><div className="eyebrow">YOUR IDENTITY</div><h1>{user.name}</h1><p>{user.email} · {user.studentId}</p><span className="role-pill">{user.role.toUpperCase()}</span></div></div>
    <div className="profile-grid">
      <div className="profile-stat"><b>{lost.length}</b><span>Lost reports</span></div>
      <div className="profile-stat"><b>{claims.filter(c => c.status === "approved").length}</b><span>Recovered</span></div>
      <div className="profile-stat"><b>{found.filter(f => f.finder === user.name).length}</b><span>Found by you</span></div>
      <div className="profile-stat"><b>{user.points || 0}</b><span>Reward points</span></div>
    </div>
    <div className="profile-panel"><div className="section-head"><div><div className="eyebrow">SECURITY</div><h2>Account controls</h2></div></div><div className="control-row"><span>Role</span><b>{user.role}</b></div><div className="control-row"><span>Account status</span><b className="green">Active</b></div><div className="control-row"><span>Authentication</span><b>Validated session</b></div><button className="secondary" onClick={() => go("myitems")}>VIEW MY CASES →</button></div>
  </section>;
}

function Admin({ users, setUsers, lost, found, claims, activity, approveClaim, rejectClaim, setLost, setFound, addActivity, notify, isAdmin }) {
  const [tab, setTab] = useState("overview");
  const [q, setQ] = useState("");

  const toggleUser = id => {
    if (!isAdmin) return notify("Only administrators can manage users.");
    setUsers(us => us.map(u => u.id === id && u.id !== "u_admin" ? { ...u, active: !u.active } : u));
    notify("User status updated.");
  };
  const changeRole = (id, role) => {
    if (!isAdmin) return notify("Only administrators can change roles.");
    setUsers(us => us.map(u => u.id === id && u.id !== "u_admin" ? { ...u, role } : u));
    addActivity(`User role changed to ${role}`);
  };
  const removeItem = (type, id) => {
    if (!isAdmin) return notify("Only administrators can delete items.");
    if (type === "lost") setLost(x => x.filter(i => i.id !== id)); else setFound(x => x.filter(i => i.id !== id));
    addActivity(`${type === "lost" ? "Lost" : "Found"} item ${id} deleted`);
    notify("Record deleted.");
  };

  const usersFiltered = users.filter(u => `${u.name} ${u.email} ${u.studentId}`.toLowerCase().includes(q.toLowerCase()));
  return <section className="page-section">
    <div className="admin-hero"><div><div className="eyebrow">INFINITY CONTROL CENTER</div><h1>Admin Dashboard</h1><p>Manage users, inventory, claims and permissions from one command center.</p></div><div className="admin-core">✺</div></div>
    <div className="admin-stats"><Metric icon="◎" value={users.length} label="Users" /><Metric icon="⌕" value={lost.length} label="Lost items" /><Metric icon="◈" value={found.length} label="Found items" /><Metric icon="✓" value={claims.filter(c => c.status === "pending").length} label="Pending claims" /></div>
    <div className="admin-tabs">{["overview", "users", "items", "claims", "permissions", "activity"].map(t => <button key={t} className={tab === t ? "active" : ""} onClick={() => setTab(t)}>{t}</button>)}</div>

    {tab === "overview" && <div className="admin-overview">
      <div className="admin-panel"><div className="panel-title">Recovery pipeline</div>{[["Lost reports", lost.length], ["Found inventory", found.length], ["Pending claims", claims.filter(c => c.status === "pending").length], ["Approved claims", claims.filter(c => c.status === "approved").length]].map(([a, b]) => <div className="bar-row" key={a}><span>{a}</span><b>{b}</b><i><em style={{ width: `${Math.min(100, b * 8 + 12)}%` }} /></i></div>)}</div>
      <div className="admin-panel"><div className="panel-title">Recent activity</div>{activity.slice(0, 5).map(a => <div className="activity" key={a.id}><span>✦</span><div><b>{a.text}</b><small>{a.actor} · {a.time}</small></div></div>)}</div>
    </div>}

    {tab === "users" && <div className="admin-panel table-panel"><div className="table-head"><div className="panel-title">User management</div><input value={q} onChange={e => setQ(e.target.value)} placeholder="Search users..." /></div><table><thead><tr><th>User</th><th>Student ID</th><th>Role</th><th>Status</th><th>Permission</th></tr></thead><tbody>{usersFiltered.map(u => <tr key={u.id}><td><b>{u.name}</b><small>{u.email}</small></td><td>{u.studentId}</td><td><select value={u.role} disabled={!isAdmin || u.id === "u_admin"} onChange={e => changeRole(u.id, e.target.value)}><option value="student">Student</option><option value="staff">Staff</option><option value="admin">Admin</option></select></td><td><span className={u.active ? "green" : "red"}>{u.active ? "Active" : "Disabled"}</span></td><td><button className="tiny" onClick={() => toggleUser(u.id)}>{u.active ? "Disable" : "Enable"}</button></td></tr>)}</tbody></table></div>}

    {tab === "items" && <div className="admin-panel table-panel"><div className="panel-title">All item records</div><table><thead><tr><th>ID</th><th>Item</th><th>Type</th><th>Location</th><th>Status</th><th>Action</th></tr></thead><tbody>{[...lost.map(i => ({ ...i, _type: "Lost" })), ...found.map(i => ({ ...i, _type: "Found" }))].map(i => <tr key={`${i._type}-${i.id}`}><td>{i.id}</td><td><b>{i.name}</b></td><td>{i._type}</td><td>{i.loc}</td><td>{statusLabel(i.status)}</td><td><button className="tiny danger" onClick={() => removeItem(i._type.toLowerCase(), i.id)}>Delete</button></td></tr>)}</tbody></table></div>}

    {tab === "claims" && <div className="admin-panel table-panel"><div className="panel-title">Claim verification queue</div><table><thead><tr><th>Claim</th><th>Owner</th><th>Item</th><th>Status</th><th>Decision</th></tr></thead><tbody>{claims.map(c => { const owner = users.find(u => u.id === c.userId); const item = lost.find(i => i.id === c.itemId); return <tr key={c.id}><td>{c.id}</td><td>{owner?.name || "Unknown"}</td><td>{item?.name || c.itemId}</td><td>{statusLabel(c.status)}</td><td>{c.status === "pending" ? <div className="actions"><button className="tiny approve" onClick={() => approveClaim(c)}>Approve</button><button className="tiny danger" onClick={() => rejectClaim(c)}>Reject</button></div> : <span className={c.status === "approved" ? "green" : "red"}>{c.status}</span>}</td></tr> })}</tbody></table></div>}

    {tab === "permissions" && <div className="admin-panel table-panel"><div className="panel-title">Permission matrix</div><table><thead><tr><th>Permission</th><th>Student</th><th>Staff</th><th>Admin</th></tr></thead><tbody>{[["Report lost", "✓", "✓", "✓"], ["Register found", "—", "✓", "✓"], ["View all users", "—", "Limited", "✓"], ["Verify claims", "—", "✓", "✓"], ["Delete records", "—", "—", "✓"], ["Manage roles", "—", "—", "✓"], ["System settings", "—", "—", "✓"]].map(r => <tr key={r[0]}>{r.map((x, i) => <td key={i} className={x === "✓" ? "green" : ""}>{x}</td>)}</tr>)}</tbody></table></div>}

    {tab === "activity" && <div className="admin-panel">{activity.map(a => <div className="activity" key={a.id}><span>✦</span><div><b>{a.text}</b><small>{a.actor} · {a.time}</small></div></div>)}</div>}
  </section>;
}

function Empty({ text }) { return <div className="empty"><div>◇</div><h3>{text}</h3><p>Try another stone or search term.</p></div>; }

function Modal({ modal, close, addLost, addFound, submitClaim, user }) {
  if (modal.type === "success") return <Overlay close={close}><div className="success-modal"><div className="success-gem">✓</div><div className="eyebrow">CASE CREATED</div><h2>{modal.title}</h2><p>Your tracking ID is</p><strong>{modal.item.id}</strong><button className="primary" onClick={close}>DONE</button></div></Overlay>;
  if (modal.type === "detail") return <Overlay close={close}><div className="detail-modal"><div className="detail-gem" style={stoneStyle(modal.item.cat)}>{modal.item.icon}</div><div className="eyebrow">{modal.type === "detail" ? STONES[modal.item.cat].label.toUpperCase() : ""}</div><h2>{modal.item.name}</h2><div className="detail-status">{statusLabel(modal.item.status)}</div><div className="detail-list"><span>ID<b>{modal.item.id}</b></span><span>LOCATION<b>{modal.item.loc}</b></span><span>DATE<b>{modal.item.date}</b></span><span>DESCRIPTION<b>{modal.item.desc || "No description provided."}</b></span></div>{modal.type === "detail" && modal.type && <>{modal.item.status !== "approved" && <button className="primary full" onClick={() => submitClaim(modal.item)}>CLAIM THIS ITEM</button>}</>}<button className="secondary full" onClick={close}>CLOSE</button></div></Overlay>;
  if (modal.type === "lostForm") return <ItemForm title="Report a Lost Item" submit={addLost} close={close} />;
  if (modal.type === "foundForm") return <ItemForm title="Register a Found Item" submit={addFound} close={close} found />;
  return null;
}

function Overlay({ children, close }) { return <div className="overlay" onMouseDown={e => { if (e.target === e.currentTarget) close() }}><div className="modal-shell"><button className="modal-x" onClick={close}>×</button>{children}</div></div>; }

function ItemForm({ title, submit, close, found }) {
  const [f, setF] = useState({ name: "", cat: "space", loc: "", date: "", desc: "", finder: "" });
  const change = (k, v) => setF(x => ({ ...x, [k]: v }));
  return <Overlay close={close}><div className="form-modal"><div className="eyebrow">{found ? "STAFF / FINDER ENTRY" : "PRIVATE REPORT"}</div><h2>{title}</h2><p>{found ? "Register an item so its owner can discover it." : "Tell us enough to identify your item without exposing private proof."}</p>
    <label>Item name<input value={f.name} onChange={e => change("name", e.target.value)} placeholder="e.g. Blue Water Bottle" /></label>
    <div className="two"><label>Stone<select value={f.cat} onChange={e => change("cat", e.target.value)}>{STONE_ORDER.map(k => <option key={k} value={k}>{STONES[k].label}</option>)}</select></label><label>Date<input type="date" value={f.date} onChange={e => change("date", e.target.value)} /></label></div>
    <label>Location<input value={f.loc} onChange={e => change("loc", e.target.value)} placeholder="Library, 2nd Floor" /></label>
    {found && <label>Finder name<input value={f.finder} onChange={e => change("finder", e.target.value)} placeholder="Optional" /></label>}
    <label>Description<textarea value={f.desc} onChange={e => change("desc", e.target.value)} placeholder="Color, brand, marks, identifying details..." /></label>
    <button className="primary full" onClick={() => submit(f)}>{found ? "REGISTER FOUND ITEM" : "SUBMIT LOST REPORT"} →</button>
  </div></Overlay>;
}

/* Global styles */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Inter:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;600;700&display=swap');
*{box-sizing:border-box}html,body,#root{margin:0;min-height:100%;font-family:Inter,sans-serif}.lf-app,.auth{--bg:#080A10;--surface:#10131B;--surface2:#161A24;--surface3:#202534;--border:#252B3A;--text:#F4F6FB;--muted:#9BA3B8;--faint:#646D82;--primary:#8878FF;--primary2:#5E52E8;background:var(--bg);color:var(--text);min-height:100vh}.lf-app.light,.auth.light{--bg:#F3F5FA;--surface:#fff;--surface2:#F7F8FC;--surface3:#E9ECF5;--border:#E0E4EE;--text:#171A24;--muted:#657087;--faint:#9299AA}.lf-app button,.auth button,.lf-app input,.auth input,.lf-app select,.auth select,.lf-app textarea{font:inherit}.lf-app button,.auth button{cursor:pointer}.sidebar{position:fixed;inset:0 auto 0 0;width:248px;background:var(--surface);border-right:1px solid var(--border);padding:22px 16px;display:flex;flex-direction:column;z-index:20}.brand{display:flex;gap:11px;align-items:center;padding:4px 6px 28px;cursor:pointer}.brand-core{width:38px;height:38px;border-radius:12px;background:radial-gradient(circle at 35% 30%,#fff,#9B8DFF 18%,#6556EF 52%,#27205D);display:grid;place-items:center;box-shadow:0 0 30px #7566ff66;font-size:20px}.brand b{font:700 15px Space Grotesk}.brand b span,.auth-brand span{color:#9A8DFF}.brand small{display:block;color:var(--faint);font:500 8px "DM Mono";letter-spacing:2px;margin-top:2px}.realm-label,.eyebrow{font:500 9px "DM Mono";letter-spacing:2px;color:#8B7CFF}.realm-label{padding:0 10px 9px;color:var(--faint)}nav{display:grid;gap:5px}.nav{position:relative;border:0;background:transparent;color:var(--muted);padding:12px 12px;border-radius:11px;text-align:left;display:flex;align-items:center;gap:12px;font-size:13px}.nav span{font-size:17px;width:20px;text-align:center}.nav:hover{background:var(--surface2);color:var(--text)}.nav.active{background:linear-gradient(90deg,#8878ff1e,transparent);color:var(--text);box-shadow:inset 3px 0 #8878ff}.nav em{margin-left:auto;font:500 7px "DM Mono";color:#9A8DFF}.sidebar-bottom{margin-top:auto}.mini-card{display:flex;align-items:center;gap:10px;padding:10px;background:var(--surface2);border:1px solid var(--border);border-radius:12px;cursor:pointer}.avatar,.profile-avatar{display:grid;place-items:center;border-radius:50%;background:linear-gradient(135deg,#8B7CFF,#4E43D4);color:white;font-weight:800}.avatar{width:34px;height:34px;font-size:11px}.mini-card b{display:block;font-size:12px}.mini-card small{font:500 8px "DM Mono";color:var(--faint)}.theme-btn,.logout{width:100%;margin-top:8px;padding:10px;border:1px solid var(--border);border-radius:10px;background:transparent;color:var(--muted);text-align:left}.theme-btn:hover{background:var(--surface2);color:var(--text)}.logout{color:#F37A7A;border-color:#F37A7A22}.logout:hover{background:#F37A7A12}.main{margin-left:248px;min-height:100vh;padding:0 34px}.topbar{height:78px;display:flex;align-items:center;gap:12px;border-bottom:1px solid var(--border)}.search{display:flex;align-items:center;gap:9px;background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:0 13px;max-width:520px;flex:1}.search span{color:var(--faint);font-size:20px}.search input{width:100%;height:42px;border:0;outline:0;background:transparent;color:var(--text);font-size:12px}.top-action,.secondary{background:var(--surface);border:1px solid var(--border);color:var(--text);border-radius:10px;padding:11px 14px;font-size:11px}.profile-chip{display:flex;align-items:center;gap:8px;background:transparent;border:0;color:var(--text);padding:4px}.profile-chip b{display:block;font-size:11px;text-align:left}.profile-chip small{display:block;color:var(--faint);font:500 8px "DM Mono";text-align:left}.profile-chip>span{color:var(--faint)}.hero{min-height:510px;display:grid;grid-template-columns:1.05fr .95fr;align-items:center;gap:30px;padding:58px 20px 45px;position:relative;overflow:hidden}.hero:before{content:"";position:absolute;width:500px;height:500px;border-radius:50%;background:#6C63FF12;filter:blur(70px);right:10%;top:5%}.hero h1{font:700 clamp(42px,5vw,72px) Space Grotesk;margin:12px 0 20px;letter-spacing:-3px;line-height:.96;position:relative}.hero h1 span{background:linear-gradient(90deg,#fff,#8E7EFF 50%,#5E9CFF);-webkit-background-clip:text;color:transparent}.hero p{max-width:650px;color:var(--muted);font-size:14px;line-height:1.8;position:relative}.hero-buttons{display:flex;gap:10px;margin-top:27px}.primary{border:0;background:linear-gradient(135deg,#8C7EFF,#5D50E8);color:#fff;border-radius:11px;padding:12px 17px;font-weight:700;font-size:11px;box-shadow:0 10px 30px #6556ef33}.primary:hover{transform:translateY(-1px);box-shadow:0 14px 35px #6556ef55}.secondary:hover{border-color:#8878ff66}.big{width:100%;padding:14px}.full{width:100%;justify-content:center}.trust-row{display:flex;gap:18px;margin-top:18px;color:var(--faint);font-size:10px}.infinity{height:420px;position:relative;display:grid;place-items:center}.ring{position:absolute;border:1px solid #8C7EFF33;border-radius:50%;transform:rotate(28deg) skewX(-14deg)}.ring1{width:350px;height:250px;box-shadow:0 0 80px #7566ff22}.ring2{width:250px;height:180px;border-color:#ffffff15}.core{width:105px;height:105px;border-radius:30px;background:radial-gradient(circle at 30% 25%,#fff,#A89DFF 14%,#5E52E8 50%,#211C5D);display:grid;place-items:center;box-shadow:0 0 70px #7566ff77, inset 0 0 25px #fff5;z-index:2;transform:rotate(45deg)}.core span,.core small{transform:rotate(-45deg)}.core span{font-size:38px}.core small{font:500 7px "DM Mono";letter-spacing:2px;color:#fff8}.orb{position:absolute;width:78px;height:78px;border-radius:24px;border:1px solid var(--stone);background:radial-gradient(circle at 30% 25%,#fff8,var(--stone) 18%,#0000 62%),#111722;box-shadow:0 0 30px color-mix(in srgb,var(--stone) 35%,transparent);color:#fff;display:grid;place-items:center;z-index:3;transition:.25s}.orb:hover{transform:scale(1.13);box-shadow:0 0 45px color-mix(in srgb,var(--stone) 55%,transparent)}.orb span{font-size:28px}.orb b{position:absolute;top:86px;color:var(--muted);font-size:9px;font-weight:600}.o0{left:11%;top:30%}.o1{right:11%;top:30%}.o2{left:21%;bottom:9%}.o3{right:21%;bottom:9%}.o4{left:45%;top:2%}.o5{left:45%;bottom:0}.metric-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-bottom:48px}.metric{background:var(--surface);border:1px solid var(--border);border-radius:14px;padding:18px;display:flex;gap:13px;align-items:center}.metric>span{width:38px;height:38px;border-radius:11px;background:#8878ff15;color:#9B8DFF;display:grid;place-items:center;font-size:18px}.metric b{display:block;font:700 23px Space Grotesk}.metric small{color:var(--muted);font-size:9px}.section-head{margin:30px 0 15px}.section-head h2,.workflow h2{font:700 24px Space Grotesk;margin:5px 0}.stone-grid{display:grid;grid-template-columns:repeat(6,1fr);gap:10px}.stone-card{border:1px solid var(--border);background:var(--surface);border-radius:15px;padding:18px 10px;min-height:175px;color:var(--text);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:7px;position:relative;overflow:hidden}.stone-card:after{content:"";position:absolute;inset:auto -30px -60px;height:110px;background:var(--stone);filter:blur(45px);opacity:.12}.stone-card.selected{border-color:var(--stone);box-shadow:0 0 28px color-mix(in srgb,var(--stone) 18%,transparent)}.gem{width:58px;height:68px;display:grid;place-items:center;clip-path:polygon(50% 0,88% 16%,100% 50%,88% 84%,50% 100%,12% 84%,0 50%,12% 16%);background:linear-gradient(145deg,#fff8,var(--stone) 25%,#000 120%);font-size:25px;box-shadow:0 0 30px var(--stone)}.stone-card b{font:600 13px Space Grotesk}.stone-card span{font-size:8px;color:var(--muted);text-align:center;line-height:1.4}.stone-card em{font:500 8px "DM Mono";color:var(--faint);font-style:normal}.workflow{padding:60px 0}.steps{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}.step{background:var(--surface);border:1px solid var(--border);padding:22px;border-radius:14px}.step small{color:#8B7CFF;font:500 9px "DM Mono"}.step h3{font:600 16px Space Grotesk}.step p{color:var(--muted);font-size:11px;line-height:1.6}.page-section{padding:45px 0}.page-title{display:flex;justify-content:space-between;align-items:end;margin-bottom:24px}.page-title h1,.profile-hero h1,.admin-hero h1{font:700 42px Space Grotesk;margin:6px 0}.page-title p,.admin-hero p,.profile-hero p{color:var(--muted);font-size:12px}.count-badge,.role-pill{padding:8px 11px;border:1px solid var(--border);background:var(--surface);border-radius:20px;font:500 9px "DM Mono";color:var(--muted)}.stone-bar{display:flex;gap:7px;overflow:auto;padding-bottom:18px}.stone-bar button{border:1px solid var(--border);background:var(--surface);color:var(--muted);border-radius:20px;padding:8px 12px;font-size:10px;white-space:nowrap}.stone-bar button.on{color:var(--text);border-color:#8878ff;background:#8878ff12}.item-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}.item-card{padding:0;text-align:left;color:var(--text);border:1px solid var(--border);background:var(--surface);border-radius:15px;overflow:hidden;transition:.2s}.item-card:hover{transform:translateY(-4px);border-color:var(--stone);box-shadow:0 12px 35px #0004}.item-visual{height:165px;background:radial-gradient(circle at 50% 50%,color-mix(in srgb,var(--stone) 18%,transparent),transparent 65%),var(--surface2);display:grid;place-items:center;position:relative}.item-icon{font-size:62px;filter:drop-shadow(0 0 20px color-mix(in srgb,var(--stone) 30%,transparent))}.status{position:absolute;top:10px;right:10px;background:#0A0D14dd;border:1px solid var(--border);border-radius:20px;padding:5px 8px;font:500 8px "DM Mono"}.item-body{padding:14px}.item-name{font:600 16px Space Grotesk}.item-meta{color:var(--muted);font-size:10px;margin-top:6px}.item-foot{display:flex;justify-content:space-between;margin-top:15px;font-size:9px;color:var(--faint)}.item-foot b{color:#7BB5FF}.empty{padding:70px;text-align:center;border:1px dashed var(--border);border-radius:15px;color:var(--muted)}.empty div{font-size:35px;color:#8878ff}.profile-hero{display:flex;gap:20px;align-items:center;padding:30px;background:linear-gradient(120deg,#8878ff12,transparent);border:1px solid var(--border);border-radius:18px}.profile-avatar{width:90px;height:90px;font-size:25px}.profile-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin:18px 0}.profile-stat,.profile-panel,.admin-panel{background:var(--surface);border:1px solid var(--border);border-radius:15px;padding:20px}.profile-stat b{display:block;font:700 28px Space Grotesk}.profile-stat span{font-size:10px;color:var(--muted)}.control-row{display:flex;justify-content:space-between;padding:13px 0;border-bottom:1px solid var(--border);font-size:11px;color:var(--muted)}.control-row b{color:var(--text)}.green{color:#2ECC91!important}.red{color:#EF7777!important}.profile-panel .secondary{margin-top:18px}.admin-hero{padding:30px;border:1px solid var(--border);border-radius:18px;background:radial-gradient(circle at 90% 20%,#8878ff18,transparent 35%),var(--surface);display:flex;justify-content:space-between;align-items:center}.admin-core{font-size:70px;color:#9B8DFF;text-shadow:0 0 35px #8878ff}.admin-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin:15px 0}.admin-tabs{display:flex;gap:6px;border-bottom:1px solid var(--border);margin-bottom:15px;overflow:auto}.admin-tabs button{border:0;background:transparent;color:var(--muted);padding:12px 13px;font-size:10px;text-transform:uppercase}.admin-tabs button.active{color:var(--text);border-bottom:2px solid #8878ff}.admin-overview{display:grid;grid-template-columns:1fr 1fr;gap:12px}.panel-title{font:600 15px Space Grotesk;margin-bottom:18px}.bar-row{display:grid;grid-template-columns:140px 40px 1fr;align-items:center;gap:10px;font-size:10px;color:var(--muted);margin:16px 0}.bar-row b{color:var(--text)}.bar-row i{height:6px;background:var(--surface3);border-radius:10px;overflow:hidden}.bar-row em{display:block;height:100%;background:linear-gradient(90deg,#8878ff,#4A90E2);border-radius:10px}.activity{display:flex;gap:10px;padding:12px 0;border-bottom:1px solid var(--border)}.activity>span{color:#9B8DFF}.activity b{font-size:11px;display:block}.activity small{font-size:9px;color:var(--faint)}.table-panel{overflow:auto}.table-head{display:flex;justify-content:space-between;align-items:center}.table-head input{background:var(--surface2);border:1px solid var(--border);color:var(--text);border-radius:9px;padding:9px;font-size:10px}table{width:100%;border-collapse:collapse;font-size:10px}th{text-align:left;color:var(--faint);font:500 8px "DM Mono";padding:10px;border-bottom:1px solid var(--border);text-transform:uppercase}td{padding:12px 10px;border-bottom:1px solid var(--border);color:var(--muted);white-space:nowrap}td b,td small{display:block;color:var(--text)}td small{color:var(--faint);font-size:8px;margin-top:3px}td select{background:var(--surface2);border:1px solid var(--border);color:var(--text);border-radius:7px;padding:5px;font-size:9px}.tiny{border:1px solid var(--border);background:var(--surface2);color:var(--text);padding:6px 8px;border-radius:7px;font-size:8px}.tiny.danger{color:#EF7777}.tiny.approve{color:#2ECC91}.actions{display:flex;gap:5px}footer{padding:50px 0 25px;text-align:center;color:var(--faint);font:500 8px "DM Mono"}.overlay{position:fixed;inset:0;background:#05060bcc;backdrop-filter:blur(8px);z-index:100;display:grid;place-items:center;padding:20px}.modal-shell{width:min(560px,100%);max-height:90vh;overflow:auto;background:var(--surface);border:1px solid var(--border);border-radius:18px;padding:28px;position:relative;box-shadow:0 30px 100px #0008}.modal-x{position:absolute;right:14px;top:14px;width:30px;height:30px;border:1px solid var(--border);background:var(--surface2);color:var(--muted);border-radius:8px;font-size:20px}.form-modal h2,.detail-modal h2,.success-modal h2{font:700 27px Space Grotesk;margin:8px 0}.form-modal p,.detail-modal p,.success-modal p{font-size:11px;color:var(--muted);line-height:1.6}.form-modal label,.auth label{display:block;color:var(--muted);font-size:10px;margin:14px 0}.form-modal input,.form-modal select,.form-modal textarea,.auth input{display:block;width:100%;margin-top:6px;padding:11px;border:1px solid var(--border);background:var(--surface2);color:var(--text);border-radius:9px;outline:none;font-size:11px}.form-modal textarea{min-height:90px;resize:vertical}.two{display:grid;grid-template-columns:1fr 1fr;gap:10px}.detail-gem{width:90px;height:90px;clip-path:polygon(50% 0,88% 16%,100% 50%,88% 84%,50% 100%,12% 84%,0 50%,12% 16%);background:linear-gradient(145deg,#fff8,var(--stone),#000);display:grid;place-items:center;font-size:38px;margin-bottom:18px;box-shadow:0 0 40px color-mix(in srgb,var(--stone) 45%,transparent)}.detail-status{display:inline-block;padding:6px 9px;border:1px solid var(--border);border-radius:20px;font:500 8px "DM Mono";color:#9B8DFF}.detail-list{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:20px 0}.detail-list span{background:var(--surface2);padding:11px;border-radius:9px;color:var(--faint);font:500 8px "DM Mono"}.detail-list b{display:block;color:var(--text);font:600 10px Inter;margin-top:5px}.detail-modal .secondary{margin-top:8px}.success-modal{text-align:center;padding:25px}.success-gem{width:90px;height:90px;margin:0 auto 18px;border-radius:28px;background:linear-gradient(145deg,#55E9A3,#1B9A69);display:grid;place-items:center;font-size:38px;box-shadow:0 0 50px #2ECC9155}.success-modal strong{display:block;font:600 14px "DM Mono";color:#9B8DFF;margin:12px 0 22px}.success-modal .primary{width:100%}.toast{position:fixed;right:24px;bottom:24px;z-index:200;background:#141823;border:1px solid #8878ff55;color:#fff;padding:12px 16px;border-radius:10px;box-shadow:0 12px 35px #0007;font-size:11px}.auth{display:grid;grid-template-columns:1fr 460px;align-items:center;min-height:100vh;padding:40px 8%;gap:8%;overflow:hidden}.auth:before{content:"";position:absolute;width:600px;height:600px;border-radius:50%;background:#8878ff14;filter:blur(100px);left:5%;top:10%}.auth-orbit{height:600px;position:relative;display:grid;place-items:center}.auth-core{width:140px;height:140px;border-radius:40px;transform:rotate(45deg);display:grid;place-items:center;background:radial-gradient(circle,#fff,#8F83FF 15%,#5E52E8 48%,#211C5D);box-shadow:0 0 100px #8878ff88;font-size:45px;z-index:2}.auth-stone{position:absolute;width:70px;height:70px;clip-path:polygon(50% 0,88% 16%,100% 50%,88% 84%,50% 100%,12% 84%,0 50%,12% 16%);background:linear-gradient(145deg,#fff8,var(--stone),#000);display:grid;place-items:center;color:#fff;font-size:27px;box-shadow:0 0 35px color-mix(in srgb,var(--stone) 50%,transparent)}.auth-stone.s0{left:16%;top:27%}.auth-stone.s1{right:16%;top:27%}.auth-stone.s2{left:25%;bottom:22%}.auth-stone.s3{right:25%;bottom:22%}.auth-stone.s4{left:44%;top:7%}.auth-stone.s5{left:44%;bottom:7%}.auth-card{position:relative;background:var(--surface);border:1px solid var(--border);border-radius:22px;padding:34px;box-shadow:0 30px 100px #0005}.auth-brand{display:flex;gap:11px;align-items:center;margin-bottom:35px}.auth-brand b{font:700 16px Space Grotesk}.auth-brand small{display:block;color:var(--faint);font:500 8px "DM Mono";letter-spacing:2px}.auth-card h1{font:700 38px Space Grotesk;margin:8px 0}.auth-sub{font-size:11px;color:var(--muted);line-height:1.6;margin-bottom:25px}.error{background:#EF5B5B12;border:1px solid #EF5B5B33;color:#FF8E8E;border-radius:9px;padding:10px;font-size:10px}.switch-auth{text-align:center;margin:18px 0;color:var(--muted);font-size:10px}.switch-auth button,.theme-link{border:0;background:none;color:#9B8DFF}.demo-note{font-size:8px;line-height:1.6;color:var(--faint);border-top:1px solid var(--border);padding-top:14px}.theme-link{display:block;margin:15px auto 0;font-size:9px}@media(max-width:1100px){.sidebar{width:76px}.brand>div:last-child,.realm-label,.nav:not(.active) em,.nav{justify-content:center}.brand{justify-content:center}.brand>div:last-child,.nav{font-size:0}.nav span{font-size:18px}.mini-card>div:last-child,.theme-btn span,.logout span{display:none}.main{margin-left:76px}.hero{grid-template-columns:1fr}.infinity{height:350px}.stone-grid{grid-template-columns:repeat(3,1fr)}.item-grid{grid-template-columns:repeat(2,1fr)}.steps{grid-template-columns:repeat(2,1fr)}}@media(max-width:700px){.sidebar{display:none}.main{margin-left:0;padding:0 16px}.topbar{gap:5px}.top-action{display:none}.profile-chip>div:not(.avatar),.profile-chip>span{display:none}.hero{padding:35px 5px}.hero h1{font-size:45px}.infinity{transform:scale(.8);margin:-20px 0}.metric-grid,.profile-grid,.admin-stats{grid-template-columns:repeat(2,1fr)}.stone-grid,.item-grid{grid-template-columns:1fr 1fr}.steps,.admin-overview{grid-template-columns:1fr}.page-title{align-items:start;gap:10px}.page-title h1,.admin-hero h1,.profile-hero h1{font-size:30px}.admin-core{font-size:45px}.auth{grid-template-columns:1fr;padding:18px}.auth-orbit{display:none}.auth-card{margin:auto;max-width:480px;width:100%}.two,.detail-list{grid-template-columns:1fr}.stone-grid{grid-template-columns:repeat(2,1fr)}}`;
