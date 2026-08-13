import React, { useState } from "react";

/* ============================================================================================
   AUTH PAGE — Sign In / Sign Up
   Shown before the Lost & Found app. On successful submit, calls onAuth({ name, email })
   which the parent (App.jsx) uses to switch to the main app.
   This is a front-end-only mock — plug in your real auth API inside handleSubmit().
   ============================================================================================ */

export default function AuthPage({ onAuth }) {
  const [mode, setMode] = useState("signin"); // 'signin' | 'signup'
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [admission, setAdmission] = useState("");
  const [error, setError] = useState("");

  const isSignup = mode === "signup";

  const resetFields = () => {
    setPassword("");
    setConfirm("");
    setError("");
  };

  const switchMode = (next) => {
    setMode(next);
    resetFields();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password.trim()) {
      setError("Please fill in your email and password.");
      return;
    }
    if (isSignup) {
      if (!name.trim()) {
        setError("Please enter your full name.");
        return;
      }
      if (password.length < 6) {
        setError("Password should be at least 6 characters.");
        return;
      }
      if (password !== confirm) {
        setError("Passwords don't match.");
        return;
      }
    }

    // Front-end only mock — replace with a real API call.
    const displayName = isSignup ? name.trim() : email.split("@")[0];
    onAuth({
      name: displayName || "Student",
      email: email.trim(),
      admission: admission.trim() || "22BCS10234",
    });
  };

  return (
    <div className="lf-auth">
      <style>{AUTH_CSS}</style>

      {/* Animated background particles */}
      <div className="auth-particles">
        <div className="auth-particle p1"></div>
        <div className="auth-particle p2"></div>
        <div className="auth-particle p3"></div>
        <div className="auth-particle p4"></div>
        <div className="auth-particle p5"></div>
        <div className="auth-particle p6"></div>
      </div>

      <div className="auth-shell">
        {/* LEFT — brand / illustration side */}
        <div className="auth-side">
          <div className="auth-brand">
            <div className="auth-brand-mark">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M12 2L21 7V17L12 22L3 17V7L12 2Z" stroke="white" strokeWidth="1.6" strokeLinejoin="round" />
                <path d="M3 7L12 12L21 7M12 12V22" stroke="white" strokeWidth="1.6" strokeLinejoin="round" />
              </svg>
            </div>
            <div>
              <div className="auth-brand-t1">Lost &amp; Found</div>
              <div className="auth-brand-t2">Your Campus, Our Care</div>
            </div>
          </div>

          {/* ===== INFINITY STONES 3D ORBIT CLUSTER ===== */}
          <div className="stones-orbit-wrap">
            {/* Revolving Cosmic Stones Container */}
            <div className="stones-orbit-ring">

              {/* 1. Space Stone (Blue Cosmic Crystal) */}
              <div className="stone-spoke s-space">
                <div className="auth-gem-wrap gem-float-1">
                  <div className="marvel-stone stone-space" title="Space Stone">
                    <svg viewBox="0 0 100 100" className="stone-svg">
                      <defs>
                        <radialGradient id="spaceGlow" cx="45%" cy="40%" r="55%">
                          <stop offset="0%" stopColor="#dbeafe"/>
                          <stop offset="35%" stopColor="#3b82f6"/>
                          <stop offset="75%" stopColor="#1d4ed8"/>
                          <stop offset="100%" stopColor="#091e42"/>
                        </radialGradient>
                      </defs>
                      <path d="M50 8 L82 25 L92 62 L68 92 L28 88 L10 58 L22 24 Z" fill="url(#spaceGlow)"/>
                      {/* Crystal Facets */}
                      <path d="M50 8 L55 42 L82 25 Z" fill="rgba(255,255,255,0.35)"/>
                      <path d="M55 42 L92 62 L82 25 Z" fill="rgba(0,0,0,0.25)"/>
                      <path d="M55 42 L68 92 L92 62 Z" fill="rgba(0,0,0,0.35)"/>
                      <path d="M55 42 L28 88 L68 92 Z" fill="rgba(255,255,255,0.15)"/>
                      <path d="M50 8 L22 24 L55 42 Z" fill="rgba(255,255,255,0.45)"/>
                      <path d="M22 24 L10 58 L55 42 Z" fill="rgba(0,0,0,0.2)"/>
                      {/* Inner Core Light */}
                      <circle cx="48" cy="42" r="14" fill="#93c5fd" filter="blur(3px)" opacity="0.9"/>
                    </svg>
                    <div className="stone-aura aura-space"></div>
                  </div>
                </div>
              </div>

              {/* 2. Mind Stone (Yellow Cosmic Crystal) */}
              <div className="stone-spoke s-mind">
                <div className="auth-gem-wrap gem-float-2">
                  <div className="marvel-stone stone-mind" title="Mind Stone">
                    <svg viewBox="0 0 100 100" className="stone-svg">
                      <defs>
                        <radialGradient id="mindGlow" cx="45%" cy="38%" r="58%">
                          <stop offset="0%" stopColor="#fffde7"/>
                          <stop offset="30%" stopColor="#facc15"/>
                          <stop offset="70%" stopColor="#ca8a04"/>
                          <stop offset="100%" stopColor="#422006"/>
                        </radialGradient>
                      </defs>
                      <path d="M48 6 L78 18 L90 52 L74 94 L32 90 L12 60 L18 28 Z" fill="url(#mindGlow)"/>
                      <path d="M48 6 L52 45 L78 18 Z" fill="rgba(255,255,255,0.4)"/>
                      <path d="M52 45 L90 52 L78 18 Z" fill="rgba(0,0,0,0.25)"/>
                      <path d="M52 45 L74 94 L90 52 Z" fill="rgba(0,0,0,0.3)"/>
                      <path d="M52 45 L32 90 L74 94 Z" fill="rgba(255,255,255,0.15)"/>
                      <path d="M48 6 L18 28 L52 45 Z" fill="rgba(255,255,255,0.5)"/>
                      <path d="M18 28 L12 60 L52 45 Z" fill="rgba(0,0,0,0.2)"/>
                      <circle cx="48" cy="40" r="13" fill="#fef08a" filter="blur(3px)" opacity="0.95"/>
                    </svg>
                    <div className="stone-aura aura-mind"></div>
                  </div>
                </div>
              </div>

              {/* 3. Reality Stone (Red Cosmic Crystal) */}
              <div className="stone-spoke s-reality">
                <div className="auth-gem-wrap gem-float-3">
                  <div className="marvel-stone stone-reality" title="Reality Stone">
                    <svg viewBox="0 0 100 100" className="stone-svg">
                      <defs>
                        <radialGradient id="realityGlow" cx="45%" cy="38%" r="58%">
                          <stop offset="0%" stopColor="#fee2e2"/>
                          <stop offset="30%" stopColor="#ef4444"/>
                          <stop offset="70%" stopColor="#b91c1c"/>
                          <stop offset="100%" stopColor="#450a0a"/>
                        </radialGradient>
                      </defs>
                      <path d="M52 5 L88 22 L94 65 L66 95 L24 86 L8 50 L26 18 Z" fill="url(#realityGlow)"/>
                      <path d="M52 5 L50 44 L88 22 Z" fill="rgba(255,255,255,0.45)"/>
                      <path d="M50 44 L94 65 L88 22 Z" fill="rgba(0,0,0,0.3)"/>
                      <path d="M50 44 L66 95 L94 65 Z" fill="rgba(0,0,0,0.4)"/>
                      <path d="M50 44 L24 86 L66 95 Z" fill="rgba(255,255,255,0.15)"/>
                      <path d="M52 5 L26 18 L50 44 Z" fill="rgba(255,255,255,0.5)"/>
                      <path d="M26 18 L8 50 L50 44 Z" fill="rgba(0,0,0,0.25)"/>
                      <circle cx="48" cy="42" r="14" fill="#fca5a5" filter="blur(3px)" opacity="0.95"/>
                    </svg>
                    <div className="stone-aura aura-reality"></div>
                  </div>
                </div>
              </div>

              {/* 4. Power Stone (Purple Cosmic Crystal) */}
              <div className="stone-spoke s-power">
                <div className="auth-gem-wrap gem-float-4">
                  <div className="marvel-stone stone-power" title="Power Stone">
                    <svg viewBox="0 0 100 100" className="stone-svg">
                      <defs>
                        <radialGradient id="powerGlow" cx="45%" cy="38%" r="58%">
                          <stop offset="0%" stopColor="#f3e8ff"/>
                          <stop offset="30%" stopColor="#a855f7"/>
                          <stop offset="70%" stopColor="#7e22ce"/>
                          <stop offset="100%" stopColor="#3b0764"/>
                        </radialGradient>
                      </defs>
                      <path d="M45 8 L85 16 L95 55 L72 92 L28 92 L10 54 L20 20 Z" fill="url(#powerGlow)"/>
                      <path d="M45 8 L54 44 L85 16 Z" fill="rgba(255,255,255,0.4)"/>
                      <path d="M54 44 L95 55 L85 16 Z" fill="rgba(0,0,0,0.25)"/>
                      <path d="M54 44 L72 92 L95 55 Z" fill="rgba(0,0,0,0.35)"/>
                      <path d="M54 44 L28 92 L72 92 Z" fill="rgba(255,255,255,0.15)"/>
                      <path d="M45 8 L20 20 L54 44 Z" fill="rgba(255,255,255,0.5)"/>
                      <path d="M20 20 L10 54 L54 44 Z" fill="rgba(0,0,0,0.2)"/>
                      <circle cx="50" cy="42" r="14" fill="#e9d5ff" filter="blur(3px)" opacity="0.95"/>
                    </svg>
                    <div className="stone-aura aura-power"></div>
                  </div>
                </div>
              </div>

              {/* 5. Time Stone (Green Cosmic Crystal) */}
              <div className="stone-spoke s-time">
                <div className="auth-gem-wrap gem-float-5">
                  <div className="marvel-stone stone-time" title="Time Stone">
                    <svg viewBox="0 0 100 100" className="stone-svg">
                      <defs>
                        <radialGradient id="timeGlow" cx="45%" cy="38%" r="58%">
                          <stop offset="0%" stopColor="#ecfdf5"/>
                          <stop offset="30%" stopColor="#10b981"/>
                          <stop offset="70%" stopColor="#047857"/>
                          <stop offset="100%" stopColor="#022c22"/>
                        </radialGradient>
                      </defs>
                      <path d="M50 6 L84 20 L92 58 L70 94 L30 88 L12 55 L22 22 Z" fill="url(#timeGlow)"/>
                      <path d="M50 6 L52 42 L84 20 Z" fill="rgba(255,255,255,0.45)"/>
                      <path d="M52 42 L92 58 L84 20 Z" fill="rgba(0,0,0,0.25)"/>
                      <path d="M52 42 L70 94 L92 58 Z" fill="rgba(0,0,0,0.35)"/>
                      <path d="M52 42 L30 88 L70 94 Z" fill="rgba(255,255,255,0.15)"/>
                      <path d="M50 6 L22 22 L52 42 Z" fill="rgba(255,255,255,0.5)"/>
                      <path d="M22 22 L12 55 L52 42 Z" fill="rgba(0,0,0,0.2)"/>
                      <circle cx="48" cy="40" r="14" fill="#a7f3d0" filter="blur(3px)" opacity="0.95"/>
                    </svg>
                    <div className="stone-aura aura-time"></div>
                  </div>
                </div>
              </div>

              {/* 6. Soul Stone (Orange Cosmic Crystal) */}
              <div className="stone-spoke s-soul">
                <div className="auth-gem-wrap gem-float-6">
                  <div className="marvel-stone stone-soul" title="Soul Stone">
                    <svg viewBox="0 0 100 100" className="stone-svg">
                      <defs>
                        <radialGradient id="soulGlow" cx="45%" cy="38%" r="58%">
                          <stop offset="0%" stopColor="#fff7ed"/>
                          <stop offset="30%" stopColor="#f97316"/>
                          <stop offset="70%" stopColor="#c2410c"/>
                          <stop offset="100%" stopColor="#431407"/>
                        </radialGradient>
                      </defs>
                      <path d="M48 8 L80 18 L90 54 L72 90 L30 88 L14 56 L20 24 Z" fill="url(#soulGlow)"/>
                      <path d="M48 8 L50 43 L80 18 Z" fill="rgba(255,255,255,0.45)"/>
                      <path d="M50 43 L90 54 L80 18 Z" fill="rgba(0,0,0,0.25)"/>
                      <path d="M50 43 L72 90 L90 54 Z" fill="rgba(0,0,0,0.35)"/>
                      <path d="M50 43 L30 88 L72 90 Z" fill="rgba(255,255,255,0.15)"/>
                      <path d="M48 8 L20 24 L50 43 Z" fill="rgba(255,255,255,0.5)"/>
                      <path d="M20 24 L14 56 L50 43 Z" fill="rgba(0,0,0,0.2)"/>
                      <circle cx="48" cy="40" r="14" fill="#fed7aa" filter="blur(3px)" opacity="0.95"/>
                    </svg>
                    <div className="stone-aura aura-soul"></div>
                  </div>
                </div>
              </div>

            </div>

            {/* Centre Glass Circle */}
            <div className="stones-orbit-centre">
              <h1 className="auth-headline">
                Reunited<br />
                <span className="grad">with what's lost</span>.
              </h1>
            </div>
          </div>

          <p className="auth-sub">
            Report a lost item, browse what's been found, and let our AI matching engine — powered by the six Infinity Stone categories — do the searching.
          </p>

          <div className="auth-stats">
            <div className="auth-stat-card">
              <b>1,284</b><span>Items found</span>
            </div>
            <div className="auth-stat-card">
              <b>978</b><span>Items returned</span>
            </div>
            <div className="auth-stat-card">
              <b>78%</b><span>Recovery rate</span>
            </div>
          </div>
        </div>

        {/* RIGHT — form side */}
        <div className="auth-form-wrap">
          <div className="auth-card">
            <div className="auth-card-glow"></div>
            <div className="auth-tabs">
              <button className={`auth-tab ${mode === "signin" ? "active" : ""}`} onClick={() => switchMode("signin")}>
                Sign In
              </button>
              <button className={`auth-tab ${mode === "signup" ? "active" : ""}`} onClick={() => switchMode("signup")}>
                Sign Up
              </button>
            </div>

            <div className="auth-welcome-badge">
              {isSignup ? "🚀" : "👋"}
            </div>
            <h2 className="auth-title">{isSignup ? "Create your account" : "Welcome back"}</h2>
            <p className="auth-subtitle">
              {isSignup
                ? "Sign up with your college email to start reporting and tracking items."
                : "Sign in to view your reports, matches, and rewards."}
            </p>

            <form onSubmit={handleSubmit} className="auth-form">
              {isSignup && (
                <div className="form-row">
                  <label>Full Name</label>
                  <div className="auth-input-wrap">
                    <span className="auth-input-icon">👤</span>
                    <input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Rohan Verma" autoComplete="name" />
                  </div>
                </div>
              )}

              <div className="form-row">
                <label>College Email</label>
                <div className="auth-input-wrap">
                  <span className="auth-input-icon">✉️</span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@college.edu"
                    autoComplete="email"
                  />
                </div>
              </div>

              {isSignup && (
                <div className="form-row">
                  <label>Admission Number <span className="optional">(optional)</span></label>
                  <div className="auth-input-wrap">
                    <span className="auth-input-icon">🎓</span>
                    <input value={admission} onChange={(e) => setAdmission(e.target.value)} placeholder="e.g. 22BCS10234" />
                  </div>
                </div>
              )}

              <div className="form-row">
                <label>Password</label>
                <div className="auth-input-wrap">
                  <span className="auth-input-icon">🔒</span>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    autoComplete={isSignup ? "new-password" : "current-password"}
                  />
                </div>
              </div>

              {isSignup && (
                <div className="form-row">
                  <label>Confirm Password</label>
                  <div className="auth-input-wrap">
                    <span className="auth-input-icon">🔒</span>
                    <input
                      type="password"
                      value={confirm}
                      onChange={(e) => setConfirm(e.target.value)}
                      placeholder="••••••••"
                      autoComplete="new-password"
                    />
                  </div>
                </div>
              )}

              {!isSignup && (
                <div className="auth-row-between">
                  <label className="auth-remember">
                    <input type="checkbox" /> Remember me
                  </label>
                  <span className="auth-link">Forgot password?</span>
                </div>
              )}

              {error && <div className="auth-error">{error}</div>}

              <button type="submit" className="btn primary auth-submit">
                {isSignup ? "✨ Create Account" : "→ Sign In"}
              </button>
            </form>

            <div className="auth-switch">
              {isSignup ? (
                <>Already have an account? <span onClick={() => switchMode("signin")}>Sign in</span></>
              ) : (
                <>New here? <span onClick={() => switchMode("signup")}>Create an account</span></>
              )}
            </div>

            <div className="auth-trust-bar">
              <div className="auth-trust-item">
                <span>🔐</span> Encrypted
              </div>
              <div className="auth-trust-item">
                <span>🛡️</span> Confidential
              </div>
              <div className="auth-trust-item">
                <span>⚡</span> Instant Match
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const AUTH_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600;700;800&display=swap');

.lf-auth{
  --bg:#07090F; --surface:rgba(14,17,30,0.85); --surface-2:rgba(20,24,40,0.8); --surface-3:rgba(28,32,52,0.7);
  --border:rgba(0,212,255,0.12); --border-soft:rgba(0,212,255,0.07);
  --text:#F2F3F8; --text-dim:#9BA0B4; --text-faint:#5C6178;
  --primary:#00d4ff; --primary-2:#38e8ff; --primary-glow:rgba(0,212,255,0.35);
  --gold:#F5B942; --reality:#EF5B5B; --time:#2ECC91; --power:#A15DE0;
  font-family:'Inter',sans-serif; background:var(--bg); color:var(--text);
  min-height:100vh; width:100%; -webkit-font-smoothing:antialiased;
  position:relative; overflow:hidden;
}
.lf-auth *{box-sizing:border-box;}
.lf-auth input, .lf-auth button{font-family:inherit;}

/* Floating background particles */
.auth-particles{position:fixed; inset:0; pointer-events:none; z-index:0;}
.auth-particle{
  position:absolute; border-radius:50%;
  background:var(--primary); opacity:0.08;
  animation:authParticleFloat 12s ease-in-out infinite;
}
.auth-particle.p1{width:200px; height:200px; top:10%; left:5%; animation-delay:0s; background:var(--primary);}
.auth-particle.p2{width:140px; height:140px; top:60%; right:10%; animation-delay:2s; background:var(--power);}
.auth-particle.p3{width:100px; height:100px; bottom:20%; left:30%; animation-delay:4s; background:var(--time);}
.auth-particle.p4{width:80px; height:80px; top:30%; right:35%; animation-delay:1s; background:var(--gold);}
.auth-particle.p5{width:160px; height:160px; bottom:10%; right:25%; animation-delay:3s; background:var(--reality);}
.auth-particle.p6{width:120px; height:120px; top:5%; right:50%; animation-delay:5s; background:var(--primary-2);}
@keyframes authParticleFloat{
  0%{transform:translate(0,0) scale(1); filter:blur(40px);}
  33%{transform:translate(30px,-20px) scale(1.1); filter:blur(50px);}
  66%{transform:translate(-20px,30px) scale(0.9); filter:blur(35px);}
  100%{transform:translate(0,0) scale(1); filter:blur(40px);}
}

.auth-shell{min-height:100vh; display:grid; grid-template-columns:1.05fr 0.95fr; position:relative; z-index:1;}

/* LEFT SIDE */
.auth-side{
  position:relative; overflow:hidden; padding:48px 56px;
  display:flex; flex-direction:column; justify-content:center;
  background:
    radial-gradient(ellipse 620px 420px at 20% 15%, rgba(0,212,255,0.22), transparent 70%),
    radial-gradient(ellipse 480px 360px at 80% 90%, rgba(161,93,224,0.14), transparent 70%),
    radial-gradient(ellipse 300px 300px at 60% 50%, rgba(46,204,145,0.06), transparent 70%),
    var(--surface);
  border-right:1px solid var(--border-soft);
}
.auth-side::after{
  content:''; position:absolute; inset:0;
  background:linear-gradient(180deg, transparent 60%, rgba(10,11,18,0.4) 100%);
  pointer-events:none;
}
.auth-brand{display:flex; align-items:center; gap:12px; margin-bottom:44px; position:relative; z-index:1;}
.auth-brand-mark{
  width:44px; height:44px; border-radius:13px;
  background:linear-gradient(150deg, var(--primary), var(--primary-2));
  display:flex; align-items:center; justify-content:center;
  box-shadow:0 0 28px var(--primary-glow), inset 0 1px 1px rgba(255,255,255,0.15);
  animation:authBrandPulse 3s ease-in-out infinite;
}
@keyframes authBrandPulse{
  0%,100%{box-shadow:0 0 18px var(--primary-glow);}
  50%{box-shadow:0 0 36px var(--primary-glow);}
}
.auth-brand-mark svg{width:20px; height:20px;}
.auth-brand-t1{font-family:'Space Grotesk',sans-serif; font-weight:700; font-size:17px;}
.auth-brand-t2{font-size:11px; color:var(--text-faint); letter-spacing:0.3px;}

.auth-headline{
  font-family:'Space Grotesk',sans-serif; font-size:40px; font-weight:700; line-height:1.18;
  max-width:520px; margin-bottom:18px; position:relative; z-index:1;
}
.auth-headline .grad{
  background:linear-gradient(90deg, var(--primary), #A15DE0, var(--time));
  -webkit-background-clip:text; background-clip:text; color:transparent;
  background-size:200% auto;
  animation:headlineShimmer 5s ease-in-out infinite;
}
@keyframes headlineShimmer{
  0%,100%{background-position:0% center;}
  50%{background-position:100% center;}
}
.auth-sub{font-size:14.5px; color:var(--text-dim); line-height:1.65; max-width:460px; margin-bottom:36px; position:relative; z-index:1;}

/* ===== INFINITY STONES 3D ORBIT CLUSTER ===== */
.stones-orbit-wrap {
  position: relative;
  width: 450px;
  height: 450px;
  margin: 0 auto 24px;
  z-index: 1;
  flex-shrink: 0;
}

/* The spinning container that moves all stones in a circular orbit */
.stones-orbit-ring {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  animation: orbitCircleSpin 26s linear infinite;
}

@keyframes orbitCircleSpin {
  from { transform: rotate(0deg); }
  to   { transform: rotate(360deg); }
}

/* Spoke placement: uniform circular orbit pushed outward (210px radius) */
.stone-spoke {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 76px;
  height: 76px;
  margin-top: -38px;
  margin-left: -38px;
  transform-origin: center center;
}

.s-space   { transform: rotate(0deg)   translateX(210px); }
.s-mind    { transform: rotate(60deg)  translateX(210px); }
.s-reality { transform: rotate(120deg) translateX(210px); }
.s-power   { transform: rotate(180deg) translateX(210px); }
.s-time    { transform: rotate(240deg) translateX(210px); }
.s-soul    { transform: rotate(300deg) translateX(210px); }

/* Counter rotation so stones stay upright while moving in a circle */
.auth-gem-wrap {
  display: flex;
  align-items: center;
  justify-content: center;
  animation: orbitCounterSpin 18s linear infinite;
}

@keyframes orbitCounterSpin {
  from { transform: rotate(0deg); }
  to   { transform: rotate(-360deg); }
}

/* ===== MARVEL COSMIC CRYSTAL ROCK STONES ===== */
.marvel-stone {
  width: 76px;
  height: 76px;
  position: relative;
  cursor: pointer;
  transition: transform 0.35s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}
.marvel-stone:hover {
  transform: scale(1.45);
}

.stone-svg {
  width: 100%;
  height: 100%;
  display: block;
  overflow: visible;
}

.stone-aura {
  position: absolute;
  inset: -6px;
  border-radius: 50%;
  z-index: -1;
  filter: blur(10px);
  opacity: 0.85;
  transition: opacity 0.3s ease;
}
.marvel-stone:hover .stone-aura {
  opacity: 1;
  filter: blur(14px);
}

/* Authentic Marvel Stone Auras matching user reference image */
.aura-space   { background: radial-gradient(circle, rgba(59, 130, 246, 0.95), transparent 70%); }
.aura-mind    { background: radial-gradient(circle, rgba(250, 204, 21, 0.95), transparent 70%); }
.aura-reality { background: radial-gradient(circle, rgba(239, 68, 68, 0.95), transparent 70%); }
.aura-power   { background: radial-gradient(circle, rgba(168, 85, 247, 0.95), transparent 70%); }
.aura-time    { background: radial-gradient(circle, rgba(16, 185, 129, 0.95), transparent 70%); }
.aura-soul    { background: radial-gradient(circle, rgba(249, 115, 22, 0.95), transparent 70%); }

/* Centre Glass Circle */
.stones-orbit-centre {
  position: absolute;
  inset: 95px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  text-align: center;
  background: rgba(20, 24, 40, 0.45);
  border: 1px solid rgba(255, 255, 255, 0.18);
  backdrop-filter: blur(20px);
  box-shadow:
    inset 0 0 30px rgba(255, 255, 255, 0.08),
    0 12px 40px rgba(0, 0, 0, 0.5),
    0 0 40px rgba(108, 99, 255, 0.15);
  z-index: 2;
  padding: 20px;
}

.stones-orbit-centre .auth-headline {
  font-size: 21px;
  margin: 0;
  font-weight: 800;
  line-height: 1.3;
  letter-spacing: -0.3px;
}

.auth-stats{display:flex; gap:16px; position:relative; z-index:1;}
.auth-stat-card{
  display:flex; flex-direction:column;
  background:rgba(255, 255, 255, 0.03);
  backdrop-filter:blur(16px);
  border:1px solid rgba(255, 255, 255, 0.1);
  border-radius:16px;
  padding:14px 18px;
  transition:all 0.3s ease;
  box-shadow: 0 8px 32px rgba(0,0,0,0.3);
}
.auth-stat-card:hover{
  transform:translateY(-4px);
  border-color:rgba(108, 99, 255, 0.4);
  box-shadow: 0 12px 36px rgba(108, 99, 255, 0.2);
}
.auth-stats b{font-family:'Space Grotesk',sans-serif; font-size:22px; font-weight:700;}
.auth-stats span{font-size:11px; color:var(--text-faint); margin-top:3px;}

/* RIGHT SIDE — GLASSMORPHISM SIGN IN / SIGN UP */
.auth-form-wrap{
  display:flex; align-items:center; justify-content:center; padding:40px 32px;
  background:
    radial-gradient(ellipse 500px 400px at 80% 20%, rgba(108,99,255,0.15), transparent 70%),
    radial-gradient(ellipse 400px 300px at 20% 80%, rgba(0,212,255,0.1), transparent 70%),
    var(--bg);
}
.auth-card{
  width:100%; max-width:420px; position:relative;
  background: rgba(22, 26, 42, 0.45);
  backdrop-filter: blur(28px) saturate(180%);
  -webkit-backdrop-filter: blur(28px) saturate(180%);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 26px;
  padding: 36px 30px 30px;
  box-shadow:
    0 30px 70px rgba(0, 0, 0, 0.6),
    inset 0 1px 1px rgba(255, 255, 255, 0.15);
}
.auth-card-glow{
  position:absolute; top:-2px; left:-2px; right:-2px; bottom:-2px;
  border-radius:28px;
  background: linear-gradient(135deg, rgba(0,212,255,0.4), rgba(108,99,255,0.3) 50%, rgba(239,68,68,0.25));
  z-index:-1;
  filter:blur(10px);
  opacity:0.45;
}

.auth-tabs{
  display:flex;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(12px);
  border-radius:14px;
  padding:4px;
  margin-bottom:24px;
}
.auth-tab{
  flex:1; padding:11px 0; border:none; background:none; color:var(--text-dim); font-weight:600; font-size:13px;
  border-radius:11px; cursor:pointer; transition:all 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.auth-tab.active{
  background: linear-gradient(135deg, rgba(108,99,255,0.85), rgba(0,212,255,0.75));
  color:#fff;
  box-shadow:0 6px 20px rgba(0, 212, 255, 0.3);
  backdrop-filter: blur(10px);
}
.auth-tab:not(.active):hover{
  color:var(--text);
  background: rgba(255, 255, 255, 0.06);
}

.auth-welcome-badge{
  width:48px; height:48px; border-radius:50%;
  background:linear-gradient(135deg, rgba(108,99,255,0.25), rgba(0,212,255,0.15));
  border:1px solid rgba(0,212,255,0.3);
  display:flex; align-items:center; justify-content:center;
  font-size:22px; margin:0 auto 14px;
  box-shadow: 0 0 20px rgba(0,212,255,0.2);
  animation:authBadgePop 0.5s cubic-bezier(.2,.9,.3,1.2);
}
@keyframes authBadgePop{from{transform:scale(0.6); opacity:0;} to{transform:scale(1); opacity:1;}}

.auth-title{font-family:'Space Grotesk',sans-serif; font-size:23px; font-weight:700; margin-bottom:6px; text-align:center;}
.auth-subtitle{font-size:12.5px; color:var(--text-faint); margin-bottom:24px; line-height:1.55; text-align:center;}

.auth-form .form-row{margin-bottom:15px;}
.auth-form label{display:block; font-size:11.5px; font-weight:600; color:var(--text-dim); margin-bottom:6px;}
.auth-form .optional{font-weight:400; color:var(--text-faint);}
.auth-input-wrap{
  position:relative; display:flex; align-items:center;
  background: rgba(255, 255, 255, 0.03);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 14px; padding:0 14px; transition:all 0.3s ease;
  box-shadow: inset 0 1px 2px rgba(255, 255, 255, 0.05);
}
.auth-input-wrap:focus-within{
  border-color: rgba(0, 212, 255, 0.6);
  background: rgba(0, 212, 255, 0.05);
  box-shadow: 0 0 20px rgba(0, 212, 255, 0.25), inset 0 1px 2px rgba(255, 255, 255, 0.1);
}
.auth-input-icon{font-size:15px; margin-right:12px; opacity:0.6; transition:opacity 0.3s;}
.auth-input-wrap:focus-within .auth-input-icon{opacity:1; color: rgba(0, 212, 255, 0.9);}
.auth-input-wrap input{
  flex:1; background:transparent; border:none; color:var(--text); font-size:14px;
  padding:14px 0; outline:none; font-weight:500;
}
.auth-input-wrap input::placeholder{color:var(--text-faint);}

.auth-row-between{display:flex; justify-content:space-between; align-items:center; margin-top:20px; font-size:12.5px;}
.auth-remember{display:flex; align-items:center; gap:8px; color:var(--text-dim); cursor:pointer;}
.auth-remember input{accent-color:var(--primary); cursor:pointer;}
.auth-link{color:var(--primary); font-weight:600; cursor:pointer; transition:color 0.2s;}
.auth-link:hover{color:var(--primary-2); text-decoration:underline;}

.auth-submit{
  width:100%; justify-content:center; padding:15px; margin-top:28px; font-size:14.5px;
  background: linear-gradient(135deg, rgba(108,99,255,0.9), rgba(0,212,255,0.85));
  border: 1px solid rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10px);
  border-radius: 14px; font-weight:700; letter-spacing:0.3px;
  box-shadow: 0 8px 25px rgba(0, 212, 255, 0.35);
  transition: all 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.auth-submit:hover{
  transform: translateY(-2px);
  box-shadow: 0 12px 35px rgba(0, 212, 255, 0.5);
  border-color: rgba(255, 255, 255, 0.4);
}
.auth-error{
  background:rgba(239,91,91,0.1); border:1px solid rgba(239,91,91,0.35); color:#F27878;
  font-size:12px; padding:10px 14px; border-radius:11px; margin-bottom:16px;
  display:flex; align-items:center; gap:8px;
}

.btn.primary.auth-submit{
  width:100%; justify-content:center; display:flex; align-items:center; gap:8px; font-weight:700; font-size:14.5px;
  border:none; border-radius:13px; padding:14px 22px; cursor:pointer; color:#fff; margin-top:6px;
  background:linear-gradient(90deg, var(--primary), var(--primary-2)); box-shadow:0 8px 24px var(--primary-glow);
  transition:transform 0.2s, box-shadow 0.2s;
  position:relative; overflow:hidden;
}
.btn.primary.auth-submit::before{
  content:''; position:absolute; top:0; left:-100%; width:100%; height:100%;
  background:linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent);
  transition:left 0.5s ease;
}
.btn.primary.auth-submit:hover{transform:translateY(-2px); box-shadow:0 12px 32px var(--primary-glow);}
.btn.primary.auth-submit:hover::before{left:100%;}

.auth-switch{text-align:center; font-size:12.5px; color:var(--text-faint); margin-top:20px;}
.auth-switch span{color:var(--primary); font-weight:600; cursor:pointer; transition:opacity 0.15s;}
.auth-switch span:hover{opacity:0.8;}

.auth-trust-bar{
  display:flex; justify-content:center; gap:18px; margin-top:22px; padding-top:18px;
  border-top:1px solid var(--border-soft);
}
.auth-trust-item{
  display:flex; align-items:center; gap:5px;
  font-size:10.5px; font-weight:600; color:var(--text-faint);
  letter-spacing:0.2px;
}
.auth-trust-item span{font-size:13px;}

@media (max-width:860px){
  .auth-shell{grid-template-columns:1fr;}
  .auth-side{display:none;}
  .auth-form-wrap{padding:32px 20px; min-height:100vh;}
  .auth-card{max-width:380px;}
}
`;

