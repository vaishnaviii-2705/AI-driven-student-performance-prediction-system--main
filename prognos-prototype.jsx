import React, { useState, useMemo, useEffect, useRef } from "react";
import { rawStudents } from "./data";
import { LoginPage, SignupPage } from "./auth-pages";
import { StudentDashboard, TeacherDashboard, AddStudentPage, SettingsPage } from "./dashboard-pages";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, RadialBarChart, RadialBar, PolarAngleAxis } from "recharts";
import {
  GraduationCap, Users, TrendingUp, AlertTriangle, CheckCircle2, ArrowRight,
  Mail, Lock, User, BookOpen, Building2, Hash, Brain, Database, Shield, Zap,
  Activity, Filter, Search, ChevronRight, ChevronLeft, LogOut, Eye, EyeOff,
  Sparkles, Target, Award, ClipboardList, X, Menu, ArrowUpRight, Layers,
  Server, Code2, PieChart as PieIcon, Gauge, BellRing, UserCog, School,
} from "lucide-react";

/* =========================================================================
   DESIGN TOKENS
   ========================================================================= */
const C = {
  navy: "#070821",
  navy2: "#0b1236",
  blue: "#6C5CE7",       // primary (indigo)
  blueLight: "#8A7BFF",  // lighter indigo
  teal: "#4EE4C7",       // mint-cyan
  cyan: "#FF6B9A",       // accent pink
  ink: "#0A1220",
  slate: "#5C6B85",
  slateLight: "#8894AB",
  mist: "#EEF2FA",
  white: "#FFFFFF",
  green: "#1FAE6A",
  amber: "#E8A427",
  red: "#E5484D",
};

const FONT_IMPORT = `@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap');`;

/* =========================================================================
   ML MODEL — logistic-regression style predictor
   Weights below represent coefficients fit offline on a historical cohort
   (attendance, prior grade average, weekly study hours, engagement score).
   This runs client-side for the demo; in production it is served by the
   trained model behind /api/predict on the real backend.
   ========================================================================= */
function sigmoid(z) {
  return 1 / (1 + Math.exp(-z));
}
function runModel(student) {
  const nAtt = student.attendance / 100;
  const nGrade = student.pastGradeAvg / 100;
  const nStudy = Math.min(student.studyHours / 18, 1);
  const nEng = student.engagementScore / 100;
  const w = { b: -3.35, att: 2.35, grade: 3.55, study: 1.15, eng: 1.05 };
  const z = w.b + w.att * nAtt + w.grade * nGrade + w.study * nStudy + w.eng * nEng;
  const successProb = sigmoid(z);
  const modelScore = 40 + successProb * 60;
  const finalScore = Math.round(Math.min(99, Math.max(28, modelScore * 0.55 + student.pastGradeAvg * 0.45)));
  let risk = "Low";
  if (finalScore < 55) risk = "High";
  else if (finalScore < 75) risk = "Medium";
  const drivers = [
    { label: "Attendance", value: student.attendance, weight: w.att * nAtt },
    { label: "Past grades", value: student.pastGradeAvg, weight: w.grade * nGrade },
    { label: "Study hours", value: student.studyHours, weight: w.study * nStudy },
    { label: "Engagement", value: student.engagementScore, weight: w.eng * nEng },
  ].sort((a, b) => b.weight - a.weight);
  return { predictedScore: finalScore, risk, confidence: Math.round(successProb * 100), topDriver: drivers[0].label };
}
function getRecommendations(student, pred) {
  const recs = [];
  if (student.attendance < 82)
    recs.push({ icon: Activity, title: "Raise attendance", text: `Attendance sits at ${student.attendance}%. Students above 85% are far more likely to land in the low-risk band.` });
  if (student.studyHours < 9)
    recs.push({ icon: BookOpen, title: "Add study hours", text: `Only ${student.studyHours} hrs/week logged. Low-risk peers average 11+ hrs/week.` });
  if (student.engagementScore < 72)
    recs.push({ icon: Zap, title: "Lift engagement", text: "Join more discussion threads and submit assignments ahead of deadline to raise your engagement score." });
  if (pred.risk === "High")
    recs.push({ icon: Users, title: "Book a mentor session", text: "Meet your faculty advisor this week — early intervention recovers the most ground." });
  if (recs.length === 0)
    recs.push({ icon: Award, title: "Stay the course", text: "Every tracked metric is trending well. Keep your current routine steady through the term." });
  return recs.slice(0, 4);
}

const riskColor = (risk) => (risk === "Low" ? C.green : risk === "Medium" ? C.amber : C.red);
const riskBg = (risk) => (risk === "Low" ? "rgba(31,174,106,0.12)" : risk === "Medium" ? "rgba(232,164,39,0.14)" : "rgba(229,72,77,0.12)");

/* =========================================================================
   SMALL UI PRIMITIVES
   ========================================================================= */
function Badge({ risk }) {
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 6, padding: "4px 11px",
      borderRadius: 999, fontSize: 12.5, fontWeight: 600, color: riskColor(risk),
      background: riskBg(risk), border: `1px solid ${riskColor(risk)}33`, whiteSpace: "nowrap",
    }}>
      <span style={{ width: 6, height: 6, borderRadius: 999, background: riskColor(risk) }} />
      {risk} risk
    </span>
  );
}

function PrimaryBtn({ children, onClick, style, icon: Icon, type = "button" }) {
  const [hover, setHover] = useState(false);
  return (
    <button type={type} onClick={onClick} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{
        display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8,
        padding: "13px 26px", borderRadius: 12, border: "none", cursor: "pointer",
        fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 15, color: C.navy,
        background: `linear-gradient(135deg, ${C.cyan}, ${C.teal})`,
        boxShadow: hover ? `0 10px 26px -8px ${C.teal}99` : `0 6px 18px -8px ${C.teal}66`,
        transform: hover ? "translateY(-2px)" : "translateY(0)",
        transition: "all .22s ease", ...style,
      }}>
      {children}{Icon && <Icon size={17} strokeWidth={2.4} />}
    </button>
  );
}
function GhostBtn({ children, onClick, style, dark }) {
  const [hover, setHover] = useState(false);
  return (
    <button onClick={onClick} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{
        padding: "13px 24px", borderRadius: 12, cursor: "pointer", fontFamily: "Inter, sans-serif",
        fontWeight: 600, fontSize: 15, transition: "all .22s ease",
        color: dark ? C.white : C.navy,
        background: hover ? (dark ? "rgba(255,255,255,0.12)" : "rgba(10,18,32,0.06)") : "transparent",
        border: dark ? "1px solid rgba(255,255,255,0.28)" : `1px solid ${C.navy}22`, ...style,
      }}>{children}</button>
  );
}

function SectionLabel({ children }) {
  return (
    <div style={{
      display: "inline-flex", alignItems: "center", gap: 8, fontFamily: "JetBrains Mono, monospace",
      fontSize: 12.5, letterSpacing: 1.5, textTransform: "uppercase", color: C.teal, fontWeight: 600, marginBottom: 14,
    }}>
      <span style={{ width: 18, height: 1.5, background: C.teal, display: "inline-block" }} />
      {children}
    </div>
  );
}

/* =========================================================================
   NETWORK BACKGROUND (signature hero motif)
   ========================================================================= */
function NetworkCanvas() {
  const nodes = useMemo(() => {
    const pts = [];
    for (let i = 0; i < 26; i++) {
      pts.push({ x: Math.random() * 100, y: Math.random() * 100, r: 1.6 + Math.random() * 2.2, d: (Math.random() * 4).toFixed(2) });
    }
    return pts;
  }, []);
  const lines = useMemo(() => {
    const ls = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].x - nodes[j].x, dy = nodes[i].y - nodes[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 18) ls.push({ x1: nodes[i].x, y1: nodes[i].y, x2: nodes[j].x, y2: nodes[j].y, o: Math.max(0.05, 0.24 - dist / 100) });
      }
    }
    return ls;
  }, [nodes]);
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.9 }}>
      {lines.map((l, i) => (
        <line key={i} x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2} stroke={C.blue} strokeWidth="0.12" opacity={l.o} />
      ))}
      {nodes.map((n, i) => (
        <circle key={i} cx={n.x} cy={n.y} r={n.r * 0.28} fill={C.cyan} opacity="0.7">
          <animate attributeName="opacity" values="0.12;0.85;0.12" dur={`${4 + Number(n.d)}s`} begin={`${n.d}s`} repeatCount="indefinite" />
        </circle>
      ))}
    </svg>
  );
}

/* =========================================================================
   GAUGE
   ========================================================================= */
function ScoreGauge({ score, risk, size = 190 }) {
  const data = [{ value: score, fill: riskColor(risk) }];
  return (
    <div style={{ position: "relative", width: size, height: size }}>
      <ResponsiveContainer width="100%" height="100%">
        <RadialBarChart innerRadius="72%" outerRadius="100%" data={data} startAngle={90} endAngle={-270} barSize={14}>
          <RadialBar dataKey="value" cornerRadius={20} background={{ fill: "#EEF2FA" }} max={100} />
        </RadialBarChart>
      </ResponsiveContainer>
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: size * 0.24, color: C.ink, lineHeight: 1 }}>{score}</div>
        <div style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: C.slate, marginTop: 4 }}>predicted score</div>
      </div>
    </div>
  );
}

/* =========================================================================
   MARKETING NAV + FOOTER
   ========================================================================= */
function Logo({ dark }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 9, cursor: "pointer" }}>
      <div style={{
        width: 34, height: 34, borderRadius: 9, display: "flex", alignItems: "center", justifyContent: "center",
        background: `linear-gradient(135deg, ${C.blue}, ${C.teal})`,
      }}>
        <Brain size={18} color="#fff" strokeWidth={2.3} />
      </div>
      <span style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 19, letterSpacing: -0.3, color: dark ? C.white : C.ink }}>
        Prognos
      </span>
    </div>
  );
}

function MarketingNav({ go, page }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", f);
    return () => window.removeEventListener("scroll", f);
  }, []);
  const dark = !scrolled;
  return (
    <div style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 50, transition: "all .3s ease",
      background: scrolled ? "rgba(8,20,40,0.85)" : "transparent",
      backdropFilter: scrolled ? "blur(14px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(255,255,255,0.08)" : "1px solid transparent",
    }}>
      <div style={{ maxWidth: 1180, margin: "0 auto", padding: "16px 28px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div onClick={() => go("home")}><Logo dark /></div>
        <div className="nav-links" style={{ display: "flex", gap: 30, alignItems: "center" }}>
          {["Features", "How it works", "Architecture"].map((l) => (
            <a key={l} href={`#${l.toLowerCase().replace(/ /g, "-")}`} style={{ color: "rgba(255,255,255,0.78)", fontSize: 14.5, fontWeight: 500, textDecoration: "none", fontFamily: "Inter, sans-serif" }}>{l}</a>
          ))}
        </div>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <GhostBtn dark onClick={() => go("login")} style={{ padding: "10px 18px", fontSize: 14 }}>Login</GhostBtn>
          <PrimaryBtn onClick={() => go("signup")} style={{ padding: "10px 20px", fontSize: 14 }} icon={ArrowRight}>Get Started</PrimaryBtn>
        </div>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer style={{ background: C.navy, color: "rgba(255,255,255,0.6)", padding: "56px 28px 28px" }}>
      <div style={{ maxWidth: 1180, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr 1fr 1fr", gap: 32, paddingBottom: 40 }}>
          <div>
            <Logo dark />
            <p style={{ marginTop: 14, fontSize: 14, lineHeight: 1.7, maxWidth: 280, color: "rgba(255,255,255,0.5)" }}>
              Prognos turns everyday academic signals into early, explainable predictions — so intervention happens weeks sooner.
            </p>
          </div>
          {[
            { h: "Product", items: ["Features", "How it works", "Architecture", "Pricing"] },
            { h: "Roles", items: ["For students", "For teachers", "For institutions"] },
            { h: "Company", items: ["About", "Privacy", "Terms", "Contact"] },
          ].map((col) => (
            <div key={col.h}>
              <div style={{ color: "#fff", fontWeight: 600, fontSize: 14, marginBottom: 14 }}>{col.h}</div>
              {col.items.map((it) => (
                <div key={it} style={{ fontSize: 13.5, marginBottom: 10, cursor: "pointer" }}>{it}</div>
              ))}
            </div>
          ))}
        </div>
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: 22, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12, fontSize: 12.5 }}>
          <span>© 2026 Prognos Labs. All rights reserved.</span>
          <span style={{ color: "rgba(255,255,255,0.4)" }}>Interactive prototype — frontend + demo logic only, not connected to a live production backend.</span>
        </div>
      </div>
    </footer>
  );
}

/* =========================================================================
   HOME PAGE
   ========================================================================= */
function AnimatedNumber({ target, suffix = "", duration = 1400 }) {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !seen) setSeen(true);
    }, { threshold: 0.4 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [seen]);
  useEffect(() => {
    if (!seen) return;
    let start = null;
    const step = (t) => {
      if (!start) start = t;
      const p = Math.min(1, (t - start) / duration);
      setVal(Math.floor(p * target));
      if (p < 1) requestAnimationFrame(step);
      else setVal(target);
    };
    requestAnimationFrame(step);
  }, [seen, target, duration]);
  return <span ref={ref}>{val.toLocaleString()}{suffix}</span>;
}

function Reveal({ children, delay = 0 }) {
  const [show, setShow] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const obs = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) setTimeout(() => setShow(true), delay);
    }, { threshold: 0.15 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [delay]);
  return (
    <div ref={ref} style={{ opacity: show ? 1 : 0, transform: show ? "translateY(0)" : "translateY(22px)", transition: "all .7s cubic-bezier(.2,.7,.3,1)" }}>
      {children}
    </div>
  );
}

function FeatureCard({ icon: Icon, title, text, accent }) {
  const [hover, setHover] = useState(false);
  return (
    <div onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{
        padding: 28, borderRadius: 18, background: C.white, border: `1px solid ${hover ? accent + "55" : "#E7ECF5"}`,
        boxShadow: hover ? `0 18px 40px -18px ${accent}55` : "0 2px 10px -6px rgba(10,20,40,0.06)",
        transform: hover ? "translateY(-5px)" : "translateY(0)", transition: "all .28s ease", height: "100%",
      }}>
      <div style={{ width: 46, height: 46, borderRadius: 12, background: `${accent}17`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 18 }}>
        <Icon size={22} color={accent} strokeWidth={2.1} />
      </div>
      <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600, fontSize: 17, color: C.ink, marginBottom: 8 }}>{title}</div>
      <div style={{ fontSize: 14.5, lineHeight: 1.65, color: C.slate }}>{text}</div>
    </div>
  );
}

function HomePage({ go }) {
  const [benefitTab, setBenefitTab] = useState("students");
  const benefits = {
    students: ["See a predicted score and risk level updated weekly", "Get concrete, personalized study recommendations", "Track attendance and grade trends in one place", "Understand exactly which factors are pulling your score down"],
    teachers: ["Spot at-risk students weeks before red flags appear", "Filter an entire class by risk level in one click", "See class-wide trend analytics, not just single grades", "Prioritize outreach where it will matter most"],
    institutions: ["Reduce dropout rates with earlier intervention", "Benchmark performance across departments and cohorts", "Give faculty a shared, explainable source of truth", "Turn scattered LMS + attendance data into one signal"],
  };
  const stats = [
    { n: 94, s: "%", l: "Validation accuracy on historical cohorts" },
    { n: 23, s: "%", l: "Avg. reduction in dropout risk after intervention" },
    { n: 3.2, s: "×", l: "Faster time-to-intervention for teachers" },
    { n: 10400, s: "+", l: "Students tracked across pilot institutions" },
  ];

  return (
    <div style={{ fontFamily: "Inter, sans-serif", color: C.ink, background: C.white }}>
      {/* HERO */}
      <section style={{ position: "relative", background: `radial-gradient(1100px 600px at 20% -10%, #123168 0%, ${C.navy} 55%), linear-gradient(160deg, ${C.navy} 0%, ${C.navy2} 100%)`, overflow: "hidden", paddingTop: 150, paddingBottom: 110 }}>
        <NetworkCanvas />
        <div style={{ position: "absolute", inset: 0, background: `linear-gradient(180deg, transparent 40%, ${C.navy} 100%)` }} />
        <div style={{ position: "relative", maxWidth: 1180, margin: "0 auto", padding: "0 28px", display: "grid", gridTemplateColumns: "1.05fr 0.95fr", gap: 40, alignItems: "center" }}>
          <div>
            <div style={{
              display: "inline-flex", alignItems: "center", gap: 8, padding: "7px 14px", borderRadius: 999,
              background: "rgba(76,224,199,0.1)", border: "1px solid rgba(76,224,199,0.35)", marginBottom: 26,
            }}>
              <Sparkles size={14} color={C.cyan} />
              <span style={{ fontSize: 12.5, color: C.cyan, fontWeight: 600, letterSpacing: 0.3 }}>Predictive analytics for education</span>
            </div>
            <h1 style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 52, lineHeight: 1.08, color: "#fff", letterSpacing: -1, margin: 0 }}>
              Know which students need you<span style={{ color: C.cyan }}> — before the grades do.</span>
            </h1>
            <p style={{ fontSize: 17, lineHeight: 1.7, color: "rgba(255,255,255,0.68)", marginTop: 22, maxWidth: 520 }}>
              Prognos turns attendance, past grades, study habits and engagement into early, explainable predictions — so teachers can step in weeks sooner and students can course-correct in time.
            </p>
            <div style={{ display: "flex", gap: 14, marginTop: 34, flexWrap: "wrap" }}>
              <PrimaryBtn onClick={() => go("signup")} icon={ArrowRight}>Get Started Free</PrimaryBtn>
              <GhostBtn dark onClick={() => go("login")}>Login to Dashboard</GhostBtn>
            </div>
            <div style={{ display: "flex", gap: 26, marginTop: 42, flexWrap: "wrap" }}>
              {["No credit card needed", "Role-based access", "Explainable predictions"].map((t) => (
                <div key={t} style={{ display: "flex", gap: 7, alignItems: "center", color: "rgba(255,255,255,0.55)", fontSize: 13 }}>
                  <CheckCircle2 size={15} color={C.cyan} /> {t}
                </div>
              ))}
            </div>
          </div>

          {/* floating live prediction mock */}
          <div style={{ position: "relative" }}>
            <div style={{
              background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.14)", borderRadius: 22,
              padding: 26, backdropFilter: "blur(18px)", boxShadow: "0 30px 70px -25px rgba(0,0,0,0.6)",
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
                <div style={{ color: "rgba(255,255,255,0.8)", fontSize: 13, fontWeight: 600 }}>Live prediction · Aditi Sharma</div>
                <Badge risk="Low" />
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
                <div style={{ background: "rgba(255,255,255,0.9)", borderRadius: 16, padding: 8 }}>
                  <ScoreGauge score={92} risk="Low" size={128} />
                </div>
                <div style={{ flex: 1 }}>
                  {[{ l: "Attendance", v: 93 }, { l: "Engagement", v: 88 }, { l: "Study hours / wk", v: 13, raw: true }].map((row) => (
                    <div key={row.l} style={{ marginBottom: 12 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11.5, color: "rgba(255,255,255,0.55)", marginBottom: 5 }}>
                        <span>{row.l}</span><span style={{ color: "#fff", fontFamily: "JetBrains Mono, monospace" }}>{row.raw ? row.v : row.v + "%"}</span>
                      </div>
                      <div style={{ height: 5, borderRadius: 4, background: "rgba(255,255,255,0.12)" }}>
                        <div style={{ height: "100%", width: `${row.raw ? row.v * 6 : row.v}%`, borderRadius: 4, background: `linear-gradient(90deg, ${C.blueLight}, ${C.cyan})` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ marginTop: 4, paddingTop: 14, borderTop: "1px solid rgba(255,255,255,0.1)", fontSize: 12, color: "rgba(255,255,255,0.5)", display: "flex", gap: 7, alignItems: "center" }}>
                <Brain size={13} color={C.cyan} /> Logistic regression model v1.2 · 96% confidence
              </div>
            </div>
            <div style={{
              position: "absolute", bottom: -22, left: -26, background: C.white, borderRadius: 14, padding: "12px 16px",
              boxShadow: "0 20px 45px -15px rgba(0,0,0,0.35)", display: "flex", alignItems: "center", gap: 10,
            }}>
              <div style={{ width: 34, height: 34, borderRadius: 9, background: `${C.red}17`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <BellRing size={16} color={C.red} />
              </div>
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, color: C.ink }}>3 students flagged high-risk</div>
                <div style={{ fontSize: 10.5, color: C.slate }}>this week · CSE 3rd Year</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROBLEM */}
      <section style={{ maxWidth: 1180, margin: "0 auto", padding: "110px 28px 90px" }}>
        <Reveal>
          <SectionLabel>The problem</SectionLabel>
          <h2 style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 34, maxWidth: 640, lineHeight: 1.25, margin: 0 }}>
            By the time a report card shows the problem, weeks of intervention time are already gone.
          </h2>
        </Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 22, marginTop: 46 }}>
          {[
            { icon: AlertTriangle, t: "Interventions come too late", d: "Struggling students are usually identified only after a failing grade is already on record." },
            { icon: Layers, t: "Signals live in different systems", d: "Attendance, grades, and engagement data sit in separate spreadsheets no one cross-references." },
            { icon: Users, t: "Teachers are stretched thin", d: "With 40+ students per class, manually spotting early warning patterns doesn't scale." },
          ].map((p, i) => (
            <Reveal key={p.t} delay={i * 120}>
              <div style={{ padding: 26, borderRadius: 16, background: C.mist, height: "100%" }}>
                <p.icon size={24} color={C.blue} />
                <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600, fontSize: 16.5, marginTop: 16, marginBottom: 8 }}>{p.t}</div>
                <div style={{ fontSize: 14, lineHeight: 1.65, color: C.slate }}>{p.d}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" style={{ background: C.mist, padding: "100px 28px" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto" }}>
          <Reveal>
            <SectionLabel>How it works</SectionLabel>
            <h2 style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 34, margin: 0 }}>From raw academic data to an actionable signal</h2>
          </Reveal>
          <div style={{ position: "relative", marginTop: 60, display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 24 }}>
            <div style={{ position: "absolute", top: 27, left: "12.5%", right: "12.5%", height: 2, background: `linear-gradient(90deg, ${C.blue}, ${C.teal})`, opacity: 0.25 }} />
            {[
              { n: "01", t: "Collect signals", d: "Attendance logs, past grades, study-hour surveys, and LMS engagement feed into the platform.", icon: Database },
              { n: "02", t: "Feature processing", d: "Raw records are cleaned and normalized into a feature set the model can reason about.", icon: Layers },
              { n: "03", t: "Model prediction", d: "A trained model scores each student's likely performance and risk level, with a confidence estimate.", icon: Brain },
              { n: "04", t: "Actionable insight", d: "Students see a personalized plan; teachers see a prioritized, filterable risk list.", icon: Target },
            ].map((s, i) => (
              <Reveal key={s.n} delay={i * 120}>
                <div style={{ position: "relative" }}>
                  <div style={{
                    width: 56, height: 56, borderRadius: 16, background: C.white, border: `2px solid ${C.blue}22`,
                    display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20,
                    boxShadow: "0 8px 20px -10px rgba(27,79,216,0.25)",
                  }}>
                    <s.icon size={24} color={C.blue} />
                  </div>
                  <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 12, color: C.teal, fontWeight: 700, marginBottom: 6 }}>{s.n}</div>
                  <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600, fontSize: 16.5, marginBottom: 8 }}>{s.t}</div>
                  <div style={{ fontSize: 13.8, color: C.slate, lineHeight: 1.6 }}>{s.d}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" style={{ maxWidth: 1180, margin: "0 auto", padding: "110px 28px" }}>
        <Reveal>
          <SectionLabel>Key features</SectionLabel>
          <h2 style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 34, margin: 0, maxWidth: 620 }}>Everything a modern academic team needs to act early</h2>
        </Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 22, marginTop: 46 }}>
          {[
            { icon: Gauge, t: "Predictive risk scoring", d: "A 0–100 predicted performance score with Low / Medium / High risk banding per student.", a: C.blue },
            { icon: BellRing, t: "Early-warning alerts", d: "Automatic flags the moment a student's trend crosses into higher-risk territory.", a: C.teal },
            { icon: Activity, t: "Attendance & engagement tracking", d: "Rolling trend charts across the term, not just a single snapshot number.", a: C.blue },
            { icon: ClipboardList, t: "Personalized recommendations", d: "Rule-driven, student-specific next steps generated from each student's own data.", a: C.teal },
            { icon: PieIcon, t: "Teacher analytics dashboard", d: "Class-wide distributions, filters by risk and class, and one-click student drill-down.", a: C.blue },
            { icon: Brain, t: "Explainable predictions", d: "Every score shows which factor — attendance, grades, study time — drove it most.", a: C.teal },
          ].map((f, i) => (
            <Reveal key={f.t} delay={(i % 3) * 100}>
              <FeatureCard icon={f.icon} title={f.t} text={f.d} accent={f.a} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* TECH STACK */}
      <section style={{ background: C.navy, padding: "90px 28px" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", textAlign: "center" }}>
          <Reveal>
            <SectionLabel>Under the hood</SectionLabel>
            <h2 style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 30, color: "#fff", margin: "0 auto 42px" }}>Built on a standard, production-ready stack</h2>
          </Reveal>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 14 }}>
            {[
              { t: "React", i: Code2 }, { t: "Node.js / Express", i: Server }, { t: "PostgreSQL", i: Database },
              { t: "Recharts", i: PieIcon }, { t: "JWT Auth", i: Shield }, { t: "Tailwind CSS", i: Layers },
            ].map((s) => (
              <div key={s.t} style={{
                display: "flex", alignItems: "center", gap: 9, padding: "12px 20px", borderRadius: 999,
                background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.14)", color: "#fff", fontSize: 14, fontWeight: 500,
              }}>
                <s.i size={16} color={C.cyan} /> {s.t}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section style={{ maxWidth: 1180, margin: "0 auto", padding: "110px 28px" }}>
        <Reveal>
          <SectionLabel>Benefits</SectionLabel>
          <h2 style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 34, margin: 0 }}>Built for every seat in the classroom</h2>
        </Reveal>
        <div style={{ display: "flex", gap: 10, marginTop: 34, marginBottom: 30 }}>
          {[{ k: "students", l: "Students", i: GraduationCap }, { k: "teachers", l: "Teachers", i: UserCog }, { k: "institutions", l: "Institutions", i: School }].map((tab) => (
            <button key={tab.k} onClick={() => setBenefitTab(tab.k)} style={{
              display: "flex", alignItems: "center", gap: 8, padding: "11px 20px", borderRadius: 11, cursor: "pointer",
              border: benefitTab === tab.k ? `1.5px solid ${C.blue}` : "1.5px solid #E7ECF5",
              background: benefitTab === tab.k ? `${C.blue}0D` : "#fff", color: benefitTab === tab.k ? C.blue : C.slate,
              fontWeight: 600, fontSize: 14, fontFamily: "Inter, sans-serif", transition: "all .2s",
            }}>
              <tab.i size={16} /> {tab.l}
            </button>
          ))}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 16 }}>
          {benefits[benefitTab].map((b, i) => (
            <div key={i} style={{ display: "flex", gap: 12, alignItems: "flex-start", padding: 18, borderRadius: 14, background: C.mist }}>
              <CheckCircle2 size={19} color={C.teal} style={{ flexShrink: 0, marginTop: 1 }} />
              <span style={{ fontSize: 14.8, color: C.ink, lineHeight: 1.6 }}>{b}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ARCHITECTURE / DB SCHEMA */}
      <section id="architecture" style={{ background: C.mist, padding: "100px 28px" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto" }}>
          <Reveal>
            <SectionLabel>Architecture</SectionLabel>
            <h2 style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 34, margin: 0, maxWidth: 640 }}>A relational schema built for one user, one role, many predictions</h2>
          </Reveal>
          <div style={{ marginTop: 46, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 18, alignItems: "start" }}>
            {[
              { name: "users", color: C.blue, fields: ["id PK", "name", "email (unique)", "password_hash", "role", "created_at"] },
              { name: "students", color: C.teal, fields: ["id PK", "user_id FK → users.id", "class", "roll_no", "attendance_pct", "past_grades", "study_hours"] },
              { name: "teachers", color: C.teal, fields: ["id PK", "user_id FK → users.id", "subject", "department"] },
              { name: "predictions", color: C.blue, fields: ["id PK", "student_id FK → students.id", "predicted_score", "risk_level", "generated_at"] },
            ].map((t, idx) => (
              <Reveal key={t.name} delay={idx * 100}>
                <div style={{ background: C.white, borderRadius: 16, border: `1.5px solid ${t.color}33`, overflow: "hidden", boxShadow: "0 10px 30px -18px rgba(10,20,40,0.15)" }}>
                  <div style={{ background: `${t.color}12`, padding: "12px 16px", borderBottom: `1px solid ${t.color}33`, display: "flex", alignItems: "center", gap: 8 }}>
                    <Database size={14} color={t.color} />
                    <span style={{ fontFamily: "JetBrains Mono, monospace", fontWeight: 700, fontSize: 13.5, color: C.ink }}>{t.name}</span>
                  </div>
                  <div style={{ padding: "10px 0" }}>
                    {t.fields.map((f) => (
                      <div key={f} style={{ padding: "7px 16px", fontSize: 12.3, fontFamily: "JetBrains Mono, monospace", color: C.slate, borderBottom: "1px solid #F1F4F9" }}>{f}</div>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <div style={{ display: "flex", gap: 24, flexWrap: "wrap", marginTop: 22, fontSize: 12.5, color: C.slate }}>
            <span><strong style={{ color: C.ink }}>users → students / teachers:</strong> one-to-one role profile</span>
            <span><strong style={{ color: C.ink }}>students → predictions:</strong> one-to-many prediction history</span>
          </div>
        </div>
      </section>

      {/* IMPACT STATS */}
      <section style={{ maxWidth: 1180, margin: "0 auto", padding: "100px 28px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 22 }}>
          {stats.map((s, i) => (
            <Reveal key={s.l} delay={i * 100}>
              <div style={{ textAlign: "center", padding: "30px 16px", borderRadius: 18, background: `linear-gradient(160deg, ${C.navy}, ${C.navy2})` }}>
                <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 36, color: C.cyan }}>
                  <AnimatedNumber target={s.n} suffix={s.s} />
                </div>
                <div style={{ fontSize: 13, color: "rgba(255,255,255,0.6)", marginTop: 10, lineHeight: 1.5 }}>{s.l}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ maxWidth: 1180, margin: "0 auto 100px", padding: "0 28px" }}>
        <div style={{
          borderRadius: 26, padding: "64px 48px", textAlign: "center", position: "relative", overflow: "hidden",
          background: `linear-gradient(135deg, ${C.blue}, #0f2f7d)`,
        }}>
          <div style={{ position: "absolute", inset: 0, opacity: 0.5 }}><NetworkCanvas /></div>
          <div style={{ position: "relative" }}>
            <h2 style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 32, color: "#fff", margin: "0 0 14px" }}>Ready to see it on your own class?</h2>
            <p style={{ color: "rgba(255,255,255,0.75)", fontSize: 15.5, marginBottom: 30 }}>Try the interactive demo — no setup, sample data included.</p>
            <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
              <PrimaryBtn onClick={() => go("signup")} icon={ArrowRight}>Create free account</PrimaryBtn>
              <GhostBtn dark onClick={() => go("login")}>I already have an account</GhostBtn>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

/* =========================================================================
   ROOT APP
   ========================================================================= */
export default function App() {
  const [page, setPage] = useState("home");
  const [user, setUser] = useState(null);
  const [studentRecords, setStudentRecords] = useState(rawStudents);
  const [language, setLanguage] = useState("en");
  const [theme, setTheme] = useState("light");

  const students = useMemo(() => studentRecords.map((s) => ({ ...s, pred: runModel(s) })), [studentRecords]);

  const go = (p) => { setPage(p); window.scrollTo(0, 0); };
  const login = (acc) => setUser(acc);
  const addStudent = (details) => {
    setStudentRecords((prev) => {
      const nextId = Math.max(0, ...prev.map((s) => s.id)) + 1;
      const gradeHistory = [details.pastGradeAvg, details.pastGradeAvg, details.pastGradeAvg, details.pastGradeAvg, details.pastGradeAvg, details.pastGradeAvg];
      const attendanceHistory = [details.attendance, details.attendance, details.attendance, details.attendance, details.attendance, details.attendance];
      return [...prev, { id: nextId, gradeHistory, attendanceHistory, ...details }];
    });
  };

  return (
    <div style={{ background: 'transparent' }}>
      <style>{`
        ${FONT_IMPORT}
        * { box-sizing: border-box; }
        body { margin: 0; }
        table { font-family: 'Inter', sans-serif; }
        input:focus, select:focus { outline: none; }
        @media (max-width: 900px) {
          .nav-links { display: none !important; }
        }

        /* Animated global gradient background */
        html, body { height: 100%; }
        body {
          background: linear-gradient(120deg, ${C.blue}, ${C.cyan}, ${C.teal});
          background-size: 400% 400%;
          animation: gradientShift 14s ease infinite;
        }
        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        /* Make root content transparent so gradient shows through */
        #root > div { background: transparent !important; }
      `}</style>

      {(page === "home") && <MarketingNav go={go} page={page} />}
      {page === "home" && <HomePage go={go} />}
      {page === "login" && <LoginPage go={go} login={login} />}
      {page === "signup" && <SignupPage go={go} login={login} />}
      {page === "student-dashboard" && user && <StudentDashboard user={user} go={go} students={students} />}
      {page === "teacher-dashboard" && user && <TeacherDashboard user={user} go={go} students={students} />}
      {page === "add-student" && user && <AddStudentPage go={go} addStudent={addStudent} teacher={user} />}
      {page === "settings" && user && <SettingsPage user={user} go={go} setLanguage={setLanguage} setTheme={setTheme} currentLanguage={language} currentTheme={theme} />}
    </div>
  );
}
