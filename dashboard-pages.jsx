import React, { useState } from "react";
import {
  ResponsiveContainer, LineChart, Line, AreaChart, Area, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, RadialBarChart, RadialBar,
  PieChart, Pie, Cell,
} from "recharts";
import {
  GraduationCap, Users, TrendingUp, AlertTriangle, CheckCircle2, ArrowRight,
  Mail, Lock, User, BookOpen, Building2, Hash, Brain, Zap,
  Activity, Search, ChevronRight, ChevronLeft, LogOut, Eye, EyeOff,
  Target, Award, ClipboardList, X, Settings, Moon, Sun, Globe,
} from "lucide-react";

const C = {
  navy: "#081428",
  navy2: "#0D1F3C",
  blue: "#1B4FD8",
  blueLight: "#3E7BFA",
  teal: "#0FBFA6",
  cyan: "#4CE0C7",
  ink: "#0A1220",
  slate: "#5C6B85",
  slateLight: "#8894AB",
  mist: "#EEF2FA",
  white: "#FFFFFF",
  green: "#1FAE6A",
  amber: "#E8A427",
  red: "#E5484D",
};

const riskColor = (risk) => (risk === "Low" ? C.green : risk === "Medium" ? C.amber : C.red);
const riskBg = (risk) => (risk === "Low" ? "rgba(31,174,106,0.12)" : risk === "Medium" ? "rgba(232,164,39,0.14)" : "rgba(229,72,77,0.12)");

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

function TextField({ icon: Icon, label, type = "text", value, onChange, placeholder, toggle }) {
  const [show, setShow] = useState(false);
  const t = toggle ? (show ? "text" : "password") : type;
  return (
    <div style={{ marginBottom: 16 }}>
      <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: C.ink, marginBottom: 7 }}>{label}</label>
      <div style={{ position: "relative" }}>
        <Icon size={16} color={C.slateLight} style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)" }} />
        <input value={value} onChange={onChange} type={t} placeholder={placeholder} style={{
          width: "100%", boxSizing: "border-box", padding: "12px 14px 12px 40px", borderRadius: 10,
          border: `1.5px solid #E3E8F1`, fontSize: 14.5, outline: "none", fontFamily: "Inter, sans-serif",
        }} onFocus={(e) => (e.target.style.borderColor = C.blue)} onBlur={(e) => (e.target.style.borderColor = "#E3E8F1")} />
        {toggle && (
          <div onClick={() => setShow((s) => !s)} style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", cursor: "pointer", color: C.slateLight }}>
            {show ? <EyeOff size={16} /> : <Eye size={16} />}
          </div>
        )}
      </div>
    </div>
  );
}

function AppNav({ user, go, logout, active }) {
  return (
    <div style={{ background: C.navy, padding: "0 28px", position: "sticky", top: 0, zIndex: 40 }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 66 }}>
        <div onClick={() => go("home")}><Logo dark /></div>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ textAlign: "right" }}>
            <div style={{ color: "#fff", fontSize: 13.5, fontWeight: 600 }}>{user.name}</div>
            <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 11.5, textTransform: "capitalize" }}>{user.role} account</div>
          </div>
          <div style={{ width: 36, height: 36, borderRadius: 999, background: `linear-gradient(135deg, ${C.blue}, ${C.teal})`, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: 14 }}>
            {user.name.split(" ").map((n) => n[0]).slice(0, 2).join("")}
          </div>
          <button onClick={() => go("settings")} style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 36, height: 36, background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.16)", color: "#fff", borderRadius: 9, cursor: "pointer", transition: "all .2s" }} onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.14)"; }} onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.08)"; }}>
            <Settings size={16} />
          </button>
          <button onClick={logout} style={{ display: "flex", alignItems: "center", gap: 6, background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.16)", color: "#fff", padding: "9px 14px", borderRadius: 9, fontSize: 13, cursor: "pointer" }}>
            <LogOut size={14} /> Logout
          </button>
        </div>
      </div>
    </div>
  );
}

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

function StatCard({ icon: Icon, label, value, accent, sub }) {
  return (
    <div style={{ background: C.white, border: "1px solid #E7ECF5", borderRadius: 16, padding: 20 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
        <div style={{ width: 38, height: 38, borderRadius: 10, background: `${accent}15`, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Icon size={18} color={accent} />
        </div>
      </div>
      <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 24, color: C.ink }}>{value}</div>
      <div style={{ fontSize: 12.5, color: C.slate, marginTop: 4 }}>{label}</div>
      {sub && <div style={{ fontSize: 11.5, color: accent, marginTop: 6, fontWeight: 600 }}>{sub}</div>}
    </div>
  );
}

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

export function StudentDashboard({ user, go, students }) {
  const student = students.find((s) => s.id === user.studentId) || students[0];
  const pred = student.pred;
  const recs = getRecommendations(student, pred);
  const gradeData = student.gradeHistory.map((g, i) => ({ term: `T${i + 1}`, grade: g }));
  const attData = student.attendanceHistory.map((a, i) => ({ month: `M${i + 1}`, attendance: a }));

  return (
    <div style={{ minHeight: "100vh", background: C.mist, fontFamily: "Inter, sans-serif" }}>
      <AppNav user={user} go={go} logout={() => go("home")} />
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "34px 28px 70px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 26, flexWrap: "wrap", gap: 12 }}>
          <div>
            <h1 style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 26, margin: 0 }}>Welcome back, {student.name.split(" ")[0]}</h1>
            <p style={{ color: C.slate, fontSize: 14, marginTop: 6 }}>{student.cls} · Roll No. {student.roll}</p>
          </div>
          <Badge risk={pred.risk} />
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1.1fr 1.4fr", gap: 20, marginBottom: 20 }}>
          <div style={{ background: C.white, border: "1px solid #E7ECF5", borderRadius: 18, padding: 26, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
            <div style={{ fontSize: 12.5, fontWeight: 600, color: C.slate, marginBottom: 10, textTransform: "uppercase", letterSpacing: 0.5 }}>Predicted performance</div>
            <ScoreGauge score={pred.predictedScore} risk={pred.risk} />
            <div style={{ display: "flex", gap: 18, marginTop: 18 }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: "JetBrains Mono, monospace", fontWeight: 700, fontSize: 16, color: C.ink }}>{pred.confidence}%</div>
                <div style={{ fontSize: 11, color: C.slate }}>confidence</div>
              </div>
              <div style={{ width: 1, background: "#E7ECF5" }} />
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: "JetBrains Mono, monospace", fontWeight: 700, fontSize: 16, color: riskColor(pred.risk) }}>{pred.risk}</div>
                <div style={{ fontSize: 11, color: C.slate }}>risk level</div>
              </div>
            </div>
            <div style={{ marginTop: 16, fontSize: 12, color: C.slate, textAlign: "center", lineHeight: 1.5 }}>
              Top driver: <strong style={{ color: C.ink }}>{pred.topDriver}</strong>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <StatCard icon={Activity} label="Current attendance" value={`${student.attendance}%`} accent={C.blue} sub={student.attendance >= 85 ? "Healthy range" : "Below target"} />
            <StatCard icon={TrendingUp} label="Past grade average" value={`${student.pastGradeAvg}%`} accent={C.teal} />
            <StatCard icon={BookOpen} label="Weekly study hours" value={student.studyHours} accent={C.blue} />
            <StatCard icon={Zap} label="Engagement score" value={`${student.engagementScore}/100`} accent={C.teal} />
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }}>
          <div style={{ background: C.white, border: "1px solid #E7ECF5", borderRadius: 18, padding: 22 }}>
            <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600, fontSize: 15.5, marginBottom: 4 }}>Attendance trend</div>
            <div style={{ fontSize: 12.5, color: C.slate, marginBottom: 14 }}>Last 6 months</div>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={attData}>
                <defs>
                  <linearGradient id="attGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={C.blue} stopOpacity={0.35} />
                    <stop offset="100%" stopColor={C.blue} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#EEF2FA" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: C.slate }} axisLine={false} tickLine={false} />
                <YAxis domain={[40, 100]} tick={{ fontSize: 12, fill: C.slate }} axisLine={false} tickLine={false} width={32} />
                <Tooltip />
                <Area type="monotone" dataKey="attendance" stroke={C.blue} fill="url(#attGrad)" strokeWidth={2.5} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div style={{ background: C.white, border: "1px solid #E7ECF5", borderRadius: 18, padding: 22 }}>
            <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600, fontSize: 15.5, marginBottom: 4 }}>Grade progression</div>
            <div style={{ fontSize: 12.5, color: C.slate, marginBottom: 14 }}>Recent performance</div>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={gradeData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#EEF2FA" vertical={false} />
                <XAxis dataKey="term" tick={{ fontSize: 12, fill: C.slate }} axisLine={false} tickLine={false} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: C.slate }} axisLine={false} tickLine={false} width={28} />
                <Tooltip />
                <Bar dataKey="grade" fill={C.teal} radius={[7, 7, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div style={{ background: C.white, border: "1px solid #E7ECF5", borderRadius: 18, padding: 22 }}>
          <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600, fontSize: 15.5, marginBottom: 16 }}>Recommended actions</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            {recs.map((r, i) => (
              <div key={i} style={{ display: "flex", gap: 12, padding: 14, borderRadius: 12, background: C.mist }}>
                <r.icon size={18} color={C.teal} style={{ marginTop: 2, flexShrink: 0 }} />
                <div>
                  <div style={{ fontWeight: 700, fontSize: 13, color: C.ink }}>{r.title}</div>
                  <div style={{ fontSize: 12.5, color: C.slate, lineHeight: 1.6, marginTop: 3 }}>{r.text}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function TeacherDashboard({ user, go, students }) {
  const [search, setSearch] = useState("");
  const [riskFilter, setRiskFilter] = useState("All");
  const [classFilter, setClassFilter] = useState("All");
  const [selected, setSelected] = useState(null);

  const classes = ["All", ...Array.from(new Set(students.map((s) => s.cls)))];

  const filtered = students.filter((s) => {
    const matchesSearch = s.name.toLowerCase().includes(search.toLowerCase()) || s.roll.toLowerCase().includes(search.toLowerCase());
    const matchesRisk = riskFilter === "All" || s.pred.risk === riskFilter;
    const matchesClass = classFilter === "All" || s.cls === classFilter;
    return matchesSearch && matchesRisk && matchesClass;
  });

  const avgScore = Math.round(students.reduce((a, s) => a + s.pred.predictedScore, 0) / students.length);
  const highRisk = students.filter((s) => s.pred.risk === "High").length;
  const medRisk = students.filter((s) => s.pred.risk === "Medium").length;
  const lowRisk = students.filter((s) => s.pred.risk === "Low").length;

  const pieData = [
    { name: "Low", value: lowRisk, color: C.green },
    { name: "Medium", value: medRisk, color: C.amber },
    { name: "High", value: highRisk, color: C.red },
  ];
  const trendData = [1, 2, 3, 4, 5, 6].map((t) => ({
    term: `T${t}`, avg: Math.round(students.reduce((a, s) => a + (s.gradeHistory[t - 1] || 0), 0) / students.length),
  }));

  return (
    <div style={{ minHeight: "100vh", background: C.mist, fontFamily: "Inter, sans-serif" }}>
      <AppNav user={user} go={go} logout={() => go("home")} />
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "34px 28px 70px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 26, flexWrap: "wrap", gap: 14 }}>
          <div>
            <h1 style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 26, margin: 0 }}>Welcome, {user.name}</h1>
            <p style={{ color: C.slate, fontSize: 14, marginTop: 6 }}>{user.subject || "Computer Science"} · {user.department || "CSE"} Department</p>
          </div>
          <PrimaryBtn onClick={() => go("add-student")} icon={ArrowRight}>+ Add Student</PrimaryBtn>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 20 }}>
          <StatCard icon={Users} label="Total students" value={students.length} accent={C.blue} />
          <StatCard icon={TrendingUp} label="Class avg. predicted score" value={avgScore} accent={C.teal} />
          <StatCard icon={AlertTriangle} label="High-risk students" value={highRisk} accent={C.red} sub="Needs attention" />
          <StatCard icon={CheckCircle2} label="Low-risk students" value={lowRisk} accent={C.green} sub="On track" />
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }}>
          <div style={{ background: C.white, border: "1px solid #E7ECF5", borderRadius: 18, padding: 22 }}>
            <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600, fontSize: 15.5, marginBottom: 14 }}>Risk distribution</div>
            <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
              <ResponsiveContainer width="55%" height={180}>
                <PieChart>
                  <Pie data={pieData} dataKey="value" innerRadius={45} outerRadius={75} paddingAngle={3}>
                    {pieData.map((d, i) => <Cell key={i} fill={d.color} />)}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div>
                {pieData.map((d) => (
                  <div key={d.name} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                    <span style={{ width: 9, height: 9, borderRadius: 999, background: d.color }} />
                    <span style={{ fontSize: 13, color: C.ink, fontWeight: 500 }}>{d.name}</span>
                    <span style={{ fontSize: 12.5, color: C.slate }}>({d.value})</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div style={{ background: C.white, border: "1px solid #E7ECF5", borderRadius: 18, padding: 22 }}>
            <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600, fontSize: 15.5, marginBottom: 4 }}>Class-wide grade trend</div>
            <div style={{ fontSize: 12.5, color: C.slate, marginBottom: 14 }}>Average across all tracked students</div>
            <ResponsiveContainer width="100%" height={160}>
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#EEF2FA" vertical={false} />
                <XAxis dataKey="term" tick={{ fontSize: 12, fill: C.slate }} axisLine={false} tickLine={false} />
                <YAxis domain={[40, 90]} tick={{ fontSize: 12, fill: C.slate }} axisLine={false} tickLine={false} width={30} />
                <Tooltip />
                <Line type="monotone" dataKey="avg" stroke={C.blue} strokeWidth={2.5} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div style={{ background: C.white, border: "1px solid #E7ECF5", borderRadius: 18, padding: 22 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18, flexWrap: "wrap", gap: 12 }}>
            <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600, fontSize: 15.5 }}>Student risk board</div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <div style={{ position: "relative" }}>
                <Search size={14} color={C.slateLight} style={{ position: "absolute", left: 11, top: "50%", transform: "translateY(-50%)" }} />
                <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search name or roll no."
                  style={{ padding: "9px 12px 9px 32px", borderRadius: 9, border: "1.5px solid #E3E8F1", fontSize: 13, outline: "none", width: 200 }} />
              </div>
              <select value={classFilter} onChange={(e) => setClassFilter(e.target.value)} style={{ padding: "9px 12px", borderRadius: 9, border: "1.5px solid #E3E8F1", fontSize: 13, color: C.ink, background: "#fff" }}>
                {classes.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
              <div style={{ display: "flex", gap: 6 }}>
                {["All", "Low", "Medium", "High"].map((r) => (
                  <button key={r} onClick={() => setRiskFilter(r)} style={{
                    padding: "9px 13px", borderRadius: 9, fontSize: 12.5, fontWeight: 600, cursor: "pointer",
                    border: riskFilter === r ? `1.5px solid ${C.blue}` : "1.5px solid #E3E8F1",
                    background: riskFilter === r ? `${C.blue}0D` : "#fff", color: riskFilter === r ? C.blue : C.slate,
                  }}>{r}</button>
                ))}
              </div>
            </div>
          </div>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  {['Student', 'Roll no.', 'Class', 'Attendance', 'Predicted score', 'Risk', ''].map((h) => (
                    <th key={h} style={{ textAlign: "left", fontSize: 12, color: C.slate, fontWeight: 600, padding: "10px 12px", borderBottom: "1px solid #EEF2FA", whiteSpace: "nowrap" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((s) => (
                  <tr key={s.id} style={{ transition: "background .15s" }} onMouseEnter={(e) => (e.currentTarget.style.background = C.mist)} onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}>
                    <td style={{ padding: "12px", borderBottom: "1px solid #F4F6FB", fontSize: 13.5, fontWeight: 600, color: C.ink }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <div style={{ width: 28, height: 28, borderRadius: 999, background: `${C.blue}15`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, color: C.blue }}>
                          {s.name.split(" ").map((n) => n[0]).slice(0, 2).join("")}
                        </div>
                        {s.name}
                      </div>
                    </td>
                    <td style={{ padding: "12px", borderBottom: "1px solid #F4F6FB", fontSize: 13, color: C.slate, fontFamily: "JetBrains Mono, monospace" }}>{s.roll}</td>
                    <td style={{ padding: "12px", borderBottom: "1px solid #F4F6FB", fontSize: 13, color: C.slate }}>{s.cls}</td>
                    <td style={{ padding: "12px", borderBottom: "1px solid #F4F6FB", fontSize: 13, color: C.ink }}>{s.attendance}%</td>
                    <td style={{ padding: "12px", borderBottom: "1px solid #F4F6FB", fontSize: 13, fontWeight: 700, color: C.ink }}>{s.pred.predictedScore}</td>
                    <td style={{ padding: "12px", borderBottom: "1px solid #F4F6FB" }}><Badge risk={s.pred.risk} /></td>
                    <td style={{ padding: "12px", borderBottom: "1px solid #F4F6FB" }}>
                      <button onClick={() => setSelected(s)} style={{ display: "flex", alignItems: "center", gap: 4, background: "none", border: "none", color: C.blue, fontWeight: 600, fontSize: 12.5, cursor: "pointer" }}>
                        View <ChevronRight size={13} />
                      </button>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr><td colSpan={7} style={{ padding: 30, textAlign: "center", color: C.slate, fontSize: 13.5 }}>No students match these filters.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {selected && <StudentDetailModal student={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}

function StudentDetailModal({ student, onClose }) {
  const pred = student.pred;
  const recs = getRecommendations(student, pred);
  const gradeData = student.gradeHistory.map((g, i) => ({ term: `T${i + 1}`, grade: g }));
  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(8,14,28,0.55)", zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
      <div onClick={(e) => e.stopPropagation()} style={{ background: C.white, borderRadius: 20, width: "100%", maxWidth: 700, maxHeight: "88vh", overflowY: "auto", padding: 30 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 22 }}>
          <div>
            <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 20, color: C.ink }}>{student.name}</div>
            <div style={{ fontSize: 13, color: C.slate, marginTop: 4 }}>{student.cls} · Roll No. {student.roll}</div>
          </div>
          <button onClick={onClose} style={{ background: C.mist, border: "none", width: 32, height: 32, borderRadius: 999, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}><X size={16} /></button>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: 26, alignItems: "center", marginBottom: 24, background: C.mist, borderRadius: 16, padding: 20 }}>
          <ScoreGauge score={pred.predictedScore} risk={pred.risk} size={130} />
          <div>
            <Badge risk={pred.risk} />
            <div style={{ fontSize: 12.5, color: C.slate, marginTop: 10, lineHeight: 1.6 }}>
              Confidence: <strong style={{ color: C.ink }}>{pred.confidence}%</strong> · Top driver: <strong style={{ color: C.ink }}>{pred.topDriver}</strong>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 14 }}>
              {[["Attendance", `${student.attendance}%`], ["Study hrs/wk", student.studyHours], ["Past grade avg", `${student.pastGradeAvg}%`], ["Engagement", `${student.engagementScore}/100`]].map(([l, v]) => (
                <div key={l} style={{ background: C.white, borderRadius: 10, padding: "9px 12px" }}>
                  <div style={{ fontSize: 10.5, color: C.slate }}>{l}</div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: C.ink }}>{v}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div style={{ marginBottom: 22 }}>
          <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600, fontSize: 14.5, marginBottom: 10 }}>Personal details</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 10 }}>
            {[ ["Email", student.email || "—"], ["Phone", student.phone || "—"], ["Date of birth", student.dob || "—"], ["Address", student.address || "—"], ["Guardian name", student.guardianName || "—"], ["Guardian phone", student.guardianPhone || "—"], ].map(([l, v]) => (
              <div key={l} style={{ background: C.mist, borderRadius: 10, padding: "9px 12px" }}>
                <div style={{ fontSize: 10.5, color: C.slate }}>{l}</div>
                <div style={{ fontSize: 13, fontWeight: 600, color: C.ink, wordBreak: "break-word" }}>{v}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ marginBottom: 22 }}>
          <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600, fontSize: 14.5, marginBottom: 10 }}>Grade history</div>
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={gradeData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#EEF2FA" vertical={false} />
              <XAxis dataKey="term" tick={{ fontSize: 11, fill: C.slate }} axisLine={false} tickLine={false} />
              <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: C.slate }} axisLine={false} tickLine={false} width={28} />
              <Tooltip />
              <Bar dataKey="grade" fill={C.blue} radius={[5, 5, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div>
          <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600, fontSize: 14.5, marginBottom: 10 }}>Recommendations</div>
          {recs.map((r, i) => (
            <div key={i} style={{ display: "flex", gap: 12, padding: "10px 0", borderBottom: i < recs.length - 1 ? "1px solid #F1F4F9" : "none" }}>
              <r.icon size={16} color={C.teal} style={{ marginTop: 2, flexShrink: 0 }} />
              <div>
                <div style={{ fontWeight: 600, fontSize: 13, color: C.ink }}>{r.title}</div>
                <div style={{ fontSize: 12.3, color: C.slate, marginTop: 2 }}>{r.text}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function AddStudentPage({ go, addStudent, teacher }) {
  const [form, setForm] = useState({
    name: "", email: "", phone: "", dob: "", address: "",
    guardianName: "", guardianPhone: "", roll: "", cls: "",
    attendance: "", pastGradeAvg: "", studyHours: "", engagementScore: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    const required = ["name", "email", "roll", "cls", "attendance", "pastGradeAvg", "studyHours", "engagementScore"];
    if (required.some((k) => !String(form[k]).trim())) {
      setError("Please fill in name, email, roll no., class, and all four academic metrics.");
      return;
    }
    const nums = ["attendance", "pastGradeAvg", "studyHours", "engagementScore"].map((k) => Number(form[k]));
    if (nums.some((n) => isNaN(n))) { setError("Attendance, grades, study hours, and engagement must be numbers."); return; }
    setError("");
    addStudent({
      name: form.name.trim(), email: form.email.trim(), phone: form.phone.trim(), dob: form.dob.trim(),
      address: form.address.trim(), guardianName: form.guardianName.trim(), guardianPhone: form.guardianPhone.trim(),
      roll: form.roll.trim(), cls: form.cls.trim(),
      attendance: Number(form.attendance), pastGradeAvg: Number(form.pastGradeAvg),
      studyHours: Number(form.studyHours), engagementScore: Number(form.engagementScore),
    });
    setSuccess(true);
    setTimeout(() => go("teacher-dashboard"), 900);
  };

  return (
    <div style={{ minHeight: "100vh", background: C.mist, fontFamily: "Inter, sans-serif" }}>
      <AppNav user={teacher} go={go} logout={() => go("home")} />
      <div style={{ maxWidth: 760, margin: "0 auto", padding: "34px 28px 80px" }}>
        <button onClick={() => go("teacher-dashboard")} style={{ display: "flex", alignItems: "center", gap: 6, background: "none", border: "none", color: C.slate, fontSize: 13.5, cursor: "pointer", marginBottom: 18, padding: 0 }}>
          <ChevronLeft size={15} /> Back to dashboard
        </button>
        <h1 style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 24, margin: "0 0 6px" }}>Add a student</h1>
        <p style={{ color: C.slate, fontSize: 14, marginBottom: 28 }}>Enter personal details and starting academic metrics. A predicted score is generated automatically once saved.</p>

        <form onSubmit={submit} style={{ background: C.white, border: "1px solid #E7ECF5", borderRadius: 18, padding: 28 }}>
          <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600, fontSize: 14.5, marginBottom: 16, color: C.blue }}>Personal details</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 4 }}>
            <TextField icon={User} label="Full name" value={form.name} onChange={set("name")} placeholder="Student's full name" />
            <TextField icon={Mail} label="Email address" value={form.email} onChange={set("email")} placeholder="student@campusmail.edu" />
            <TextField icon={Activity} label="Phone number" value={form.phone} onChange={set("phone")} placeholder="+91 90000 00000" />
            <TextField icon={ClipboardList} label="Date of birth" value={form.dob} onChange={set("dob")} placeholder="e.g. 14 Mar 2005" />
          </div>
          <TextField icon={Building2} label="Address" value={form.address} onChange={set("address")} placeholder="Street, city" />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 4 }}>
            <TextField icon={User} label="Guardian name" value={form.guardianName} onChange={set("guardianName")} placeholder="Parent / guardian name" />
            <TextField icon={Activity} label="Guardian phone" value={form.guardianPhone} onChange={set("guardianPhone")} placeholder="+91 90000 00000" />
          </div>

          <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600, fontSize: 14.5, margin: "22px 0 16px", color: C.blue }}>Academic details</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 4 }}>
            <TextField icon={Hash} label="Roll number" value={form.roll} onChange={set("roll")} placeholder="CSE21-0XX" />
            <TextField icon={BookOpen} label="Class" value={form.cls} onChange={set("cls")} placeholder="CSE • 2nd Year" />
            <TextField icon={Activity} label="Attendance %" value={form.attendance} onChange={set("attendance")} placeholder="0–100" />
            <TextField icon={TrendingUp} label="Past grade average %" value={form.pastGradeAvg} onChange={set("pastGradeAvg")} placeholder="0–100" />
            <TextField icon={BookOpen} label="Weekly study hours" value={form.studyHours} onChange={set("studyHours")} placeholder="e.g. 10" />
            <TextField icon={Zap} label="Engagement score" value={form.engagementScore} onChange={set("engagementScore")} placeholder="0–100" />
          </div>

          {error && <div style={{ background: `${C.red}12`, color: C.red, fontSize: 13, padding: "10px 14px", borderRadius: 9, marginBottom: 6 }}>{error}</div>}
          {success && <div style={{ background: `${C.green}12`, color: C.green, fontSize: 13, padding: "10px 14px", borderRadius: 9, marginBottom: 6 }}>Student added — redirecting to the risk board…</div>}

          <div style={{ display: "flex", gap: 12, marginTop: 18 }}>
            <PrimaryBtn type="submit" onClick={submit} icon={ArrowRight}>Save student</PrimaryBtn>
            <GhostBtn onClick={() => go("teacher-dashboard")}>Cancel</GhostBtn>
          </div>
        </form>
      </div>
    </div>
  );
}

export function SettingsPage({ user, go, setLanguage, setTheme, currentLanguage, currentTheme }) {
  const [form, setForm] = useState({
    name: user.name || "",
    email: user.email || "",
    phone: user.phone || "",
    dob: user.dob || "",
    address: user.address || "",
  });
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [tempTheme, setTempTheme] = useState(currentTheme || "light");
  const [tempLanguage, setTempLanguage] = useState(currentLanguage || "en");

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const savePersonalDetails = () => {
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2000);
  };

  const applyTheme = () => {
    setTheme(tempTheme);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2000);
  };

  const applyLanguage = () => {
    setLanguage(tempLanguage);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2000);
  };

  const languages = [
    { code: "en", name: "English" },
    { code: "es", name: "Español" },
    { code: "fr", name: "Français" },
    { code: "de", name: "Deutsch" },
    { code: "hi", name: "हिंदी" },
    { code: "zh", name: "中文" },
  ];

  const themes = [
    { id: "light", name: "Light", icon: Sun },
    { id: "dark", name: "Dark", icon: Moon },
    { id: "auto", name: "Auto", icon: Globe },
  ];

  return (
    <div style={{ minHeight: "100vh", background: C.mist, fontFamily: "Inter, sans-serif" }}>
      <AppNav user={user} go={go} logout={() => go("home")} />
      <div style={{ maxWidth: 900, margin: "0 auto", padding: "34px 28px 70px" }}>
        <button onClick={() => go(user.role === "student" ? "student-dashboard" : "teacher-dashboard")} style={{ display: "flex", alignItems: "center", gap: 6, background: "none", border: "none", color: C.slate, fontSize: 13.5, cursor: "pointer", marginBottom: 18, padding: 0 }}>
          <ChevronLeft size={15} /> Back to dashboard
        </button>
        <h1 style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 24, margin: "0 0 6px" }}>Settings</h1>
        <p style={{ color: C.slate, fontSize: 14, marginBottom: 28 }}>Manage your account, preferences, and display options.</p>

        {saveSuccess && (
          <div style={{ background: `${C.green}12`, color: C.green, fontSize: 13.5, padding: "12px 16px", borderRadius: 10, marginBottom: 20, border: `1px solid ${C.green}33` }}>
            ✓ Changes saved successfully
          </div>
        )}

        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 20 }}>
          {/* Personal Details Section */}
          <div style={{ background: C.white, border: "1px solid #E7ECF5", borderRadius: 18, padding: 28 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
              <div style={{ width: 40, height: 40, borderRadius: 10, background: `${C.blue}15`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <User size={20} color={C.blue} />
              </div>
              <div>
                <h2 style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600, fontSize: 16, margin: 0, color: C.ink }}>Personal Details</h2>
                <p style={{ fontSize: 12.5, color: C.slate, margin: "4px 0 0" }}>Update your profile information</p>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <div>
                <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: C.ink, marginBottom: 7 }}>Full Name</label>
                <input value={form.name} onChange={set("name")} placeholder="Your full name" style={{
                  width: "100%", boxSizing: "border-box", padding: "12px 14px", borderRadius: 10,
                  border: "1.5px solid #E3E8F1", fontSize: 14.5, outline: "none", fontFamily: "Inter, sans-serif",
                }} onFocus={(e) => (e.target.style.borderColor = C.blue)} onBlur={(e) => (e.target.style.borderColor = "#E3E8F1")} />
              </div>
              <div>
                <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: C.ink, marginBottom: 7 }}>Email Address</label>
                <input value={form.email} onChange={set("email")} placeholder="your.email@example.com" style={{
                  width: "100%", boxSizing: "border-box", padding: "12px 14px", borderRadius: 10,
                  border: "1.5px solid #E3E8F1", fontSize: 14.5, outline: "none", fontFamily: "Inter, sans-serif",
                }} onFocus={(e) => (e.target.style.borderColor = C.blue)} onBlur={(e) => (e.target.style.borderColor = "#E3E8F1")} />
              </div>
              <div>
                <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: C.ink, marginBottom: 7 }}>Phone Number</label>
                <input value={form.phone} onChange={set("phone")} placeholder="+91 90000 00000" style={{
                  width: "100%", boxSizing: "border-box", padding: "12px 14px", borderRadius: 10,
                  border: "1.5px solid #E3E8F1", fontSize: 14.5, outline: "none", fontFamily: "Inter, sans-serif",
                }} onFocus={(e) => (e.target.style.borderColor = C.blue)} onBlur={(e) => (e.target.style.borderColor = "#E3E8F1")} />
              </div>
              <div>
                <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: C.ink, marginBottom: 7 }}>Date of Birth</label>
                <input value={form.dob} onChange={set("dob")} placeholder="e.g. 14 Mar 2005" style={{
                  width: "100%", boxSizing: "border-box", padding: "12px 14px", borderRadius: 10,
                  border: "1.5px solid #E3E8F1", fontSize: 14.5, outline: "none", fontFamily: "Inter, sans-serif",
                }} onFocus={(e) => (e.target.style.borderColor = C.blue)} onBlur={(e) => (e.target.style.borderColor = "#E3E8F1")} />
              </div>
            </div>
            <div>
              <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: C.ink, marginBottom: 7, marginTop: 16 }}>Address</label>
              <textarea value={form.address} onChange={set("address")} placeholder="Street, city, state" style={{
                width: "100%", boxSizing: "border-box", padding: "12px 14px", borderRadius: 10,
                border: "1.5px solid #E3E8F1", fontSize: 14.5, outline: "none", fontFamily: "Inter, sans-serif", minHeight: 80, resize: "vertical",
              }} onFocus={(e) => (e.target.style.borderColor = C.blue)} onBlur={(e) => (e.target.style.borderColor = "#E3E8F1")} />
            </div>
            <button onClick={savePersonalDetails} style={{
              marginTop: 16, display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8,
              padding: "13px 26px", borderRadius: 12, border: "none", cursor: "pointer",
              fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 15, color: C.navy,
              background: `linear-gradient(135deg, ${C.cyan}, ${C.teal})`,
              boxShadow: `0 6px 18px -8px ${C.teal}66`, transition: "all .22s ease",
            }} onMouseEnter={(e) => { e.currentTarget.style.boxShadow = `0 10px 26px -8px ${C.teal}99`; e.currentTarget.style.transform = "translateY(-2px)"; }} onMouseLeave={(e) => { e.currentTarget.style.boxShadow = `0 6px 18px -8px ${C.teal}66`; e.currentTarget.style.transform = "translateY(0)"; }}
            >
              Save Details
            </button>
          </div>

          {/* Language Section */}
          <div style={{ background: C.white, border: "1px solid #E7ECF5", borderRadius: 18, padding: 28 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
              <div style={{ width: 40, height: 40, borderRadius: 10, background: `${C.teal}15`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Globe size={20} color={C.teal} />
              </div>
              <div>
                <h2 style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600, fontSize: 16, margin: 0, color: C.ink }}>Language</h2>
                <p style={{ fontSize: 12.5, color: C.slate, margin: "4px 0 0" }}>Choose your preferred language</p>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
              {languages.map((lang) => (
                <button key={lang.code} onClick={() => setTempLanguage(lang.code)} style={{
                  padding: "14px 16px", borderRadius: 12, border: tempLanguage === lang.code ? `2px solid ${C.teal}` : "2px solid #E7ECF5",
                  background: tempLanguage === lang.code ? `${C.teal}08` : C.white, cursor: "pointer",
                  fontFamily: "Inter, sans-serif", fontSize: 14, fontWeight: 600, color: tempLanguage === lang.code ? C.teal : C.slate,
                  transition: "all .2s ease",
                }} onMouseEnter={(e) => { if (tempLanguage !== lang.code) e.currentTarget.style.background = C.mist; }} onMouseLeave={(e) => { if (tempLanguage !== lang.code) e.currentTarget.style.background = C.white; }}
                >
                  {lang.name}
                </button>
              ))}
            </div>

            {tempLanguage !== currentLanguage && (
              <button onClick={applyLanguage} style={{
                marginTop: 16, display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8,
                padding: "11px 20px", borderRadius: 10, border: `1.5px solid ${C.teal}`, cursor: "pointer",
                fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 14, color: C.teal, background: "transparent",
                transition: "all .2s ease",
              }} onMouseEnter={(e) => { e.currentTarget.style.background = `${C.teal}08`; }} onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
              >
                Apply Language Change
              </button>
            )}
          </div>

          {/* Theme Section */}
          <div style={{ background: C.white, border: "1px solid #E7ECF5", borderRadius: 18, padding: 28 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
              <div style={{ width: 40, height: 40, borderRadius: 10, background: `${C.blue}15`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Sun size={20} color={C.blue} />
              </div>
              <div>
                <h2 style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600, fontSize: 16, margin: 0, color: C.ink }}>Theme</h2>
                <p style={{ fontSize: 12.5, color: C.slate, margin: "4px 0 0" }}>Choose your preferred color theme</p>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
              {themes.map((thm) => {
                const ThemeIcon = thm.icon;
                return (
                  <button key={thm.id} onClick={() => setTempTheme(thm.id)} style={{
                    padding: "16px", borderRadius: 12, border: tempTheme === thm.id ? `2px solid ${C.blue}` : "2px solid #E7ECF5",
                    background: tempTheme === thm.id ? `${C.blue}08` : C.white, cursor: "pointer",
                    fontFamily: "Inter, sans-serif", fontSize: 14, fontWeight: 600, color: tempTheme === thm.id ? C.blue : C.slate,
                    transition: "all .2s ease", display: "flex", flexDirection: "column", alignItems: "center", gap: 8,
                  }} onMouseEnter={(e) => { if (tempTheme !== thm.id) e.currentTarget.style.background = C.mist; }} onMouseLeave={(e) => { if (tempTheme !== thm.id) e.currentTarget.style.background = C.white; }}
                  >
                    <ThemeIcon size={24} />
                    {thm.name}
                  </button>
                );
              })}
            </div>

            {tempTheme !== currentTheme && (
              <button onClick={applyTheme} style={{
                marginTop: 16, display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8,
                padding: "11px 20px", borderRadius: 10, border: `1.5px solid ${C.blue}`, cursor: "pointer",
                fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 14, color: C.blue, background: "transparent",
                transition: "all .2s ease",
              }} onMouseEnter={(e) => { e.currentTarget.style.background = `${C.blue}08`; }} onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
              >
                Apply Theme Change
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}