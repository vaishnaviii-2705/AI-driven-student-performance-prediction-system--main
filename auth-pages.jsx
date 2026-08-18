import React, { useState } from "react";
import { GraduationCap, UserCog, Mail, Lock, User, BookOpen, Building2, Hash, ArrowRight, Brain } from "lucide-react";
import { demoAccounts } from "./data";

const C = {
  navy: "#081428",
  navy2: "#0D1F3C",
  blue: "#1B4FD8",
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

function TextField({ icon: Icon, label, value, onChange, placeholder, toggle }) {
  const [show, setShow] = useState(false);
  const t = toggle && show ? "text" : toggle ? "password" : "text";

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
            {show ? <span style={{ fontSize: 14, fontWeight: 700 }}>🙈</span> : <span style={{ fontSize: 14, fontWeight: 700 }}>👁</span>}
          </div>
        )}
      </div>
    </div>
  );
}

function RoleToggle({ role, setRole }) {
  return (
    <div style={{ display: "flex", background: C.mist, borderRadius: 11, padding: 4, marginBottom: 22 }}>
      {[{ k: "student", l: "Student", i: GraduationCap }, { k: "teacher", l: "Teacher", i: UserCog }].map((r) => (
        <button key={r.k} onClick={() => setRole(r.k)} style={{
          flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 7, padding: "10px 0",
          borderRadius: 8, border: "none", cursor: "pointer", fontWeight: 600, fontSize: 14, transition: "all .2s",
          background: role === r.k ? C.white : "transparent", color: role === r.k ? C.blue : C.slate,
          boxShadow: role === r.k ? "0 2px 8px rgba(10,20,40,0.08)" : "none",
        }}>
          <r.i size={15} /> {r.l}
        </button>
      ))}
    </div>
  );
}

function AuthShell({ side, children }) {
  return (
    <div style={{ minHeight: "100vh", display: "flex", background: C.mist, fontFamily: "Inter, sans-serif" }}>
      <div style={{ flex: 1.2, background: `radial-gradient(1000px 560px at 10% 0%, #183f7d 0%, ${C.navy} 58%)`, position: "relative", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", padding: "32px" }}>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(8,20,40,0.08), rgba(8,20,40,0.14))" }} />
        <div style={{ position: "relative", maxWidth: 440, color: C.white }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
            <div style={{ width: 38, height: 38, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", background: "linear-gradient(135deg, #1B4FD8, #0FBFA6)" }}>
              <Brain size={20} color="#fff" strokeWidth={2.2} />
            </div>
            <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 28, letterSpacing: -0.5 }}>Prognos</div>
          </div>
          <h2 style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 38, lineHeight: 1.08, letterSpacing: -1, margin: "0 0 14px" }}>{side.title}</h2>
          <p style={{ margin: 0, fontSize: 16, lineHeight: 1.7, color: "rgba(255,255,255,0.72)" }}>{side.text}</p>
        </div>
      </div>
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "32px 28px" }}>
        <div style={{ width: "100%", maxWidth: 480, background: C.white, borderRadius: 24, border: "1px solid #E7ECF5", padding: "28px 26px", boxShadow: "0 18px 50px -28px rgba(8,20,40,0.22)" }}>
          {children}
        </div>
      </div>
    </div>
  );
}

export function LoginPage({ go, login }) {
  const [role, setRole] = useState("student");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const submit = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    const trimmedEmail = email.trim().toLowerCase();
    const acc = demoAccounts.find((a) => a.email.toLowerCase() === trimmedEmail && a.role === role);
    if (!email.trim() || !password) { setError("Enter both email and password."); return; }
    if (!acc) {
      const emailExistsForOtherRole = demoAccounts.find((a) => a.email.toLowerCase() === trimmedEmail);
      if (emailExistsForOtherRole) {
        setError(`That email is registered as a ${emailExistsForOtherRole.role}. Switch the tab above to "${emailExistsForOtherRole.role === "student" ? "Student" : "Teacher"}" and try again.`);
      } else {
        setError(`No ${role} account found for that email. Try the demo account below, or sign up.`);
      }
      return;
    }
    setError("");
    login(acc);
    go(role === "student" ? "student-dashboard" : "teacher-dashboard");
  };

  return (
    <AuthShell side={{ title: "Predictions your whole department can act on.", text: "Log in to see personalized risk scores if you're a student, or a full class risk board if you're a teacher." }}>
      <div style={{ width: "100%", maxWidth: 400 }}>
        <div style={{ marginBottom: 30 }}>
          <h1 style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 26, margin: "0 0 8px" }}>Welcome back</h1>
          <p style={{ color: C.slate, fontSize: 14 }}>Log in to your Prognos dashboard.</p>
        </div>
        <RoleToggle role={role} setRole={setRole} />
        <form onSubmit={submit}>
          <TextField icon={Mail} label="Email address" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@school.edu" />
          <TextField icon={Lock} label="Password" toggle value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
          <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 20 }}>
            <a href="#" style={{ fontSize: 13, color: C.blue, textDecoration: "none", fontWeight: 500 }}>Forgot password?</a>
          </div>
          {error && <div style={{ background: `${C.red}12`, color: C.red, fontSize: 13, padding: "10px 14px", borderRadius: 9, marginBottom: 16 }}>{error}</div>}
          <PrimaryBtn type="submit" onClick={submit} style={{ width: "100%" }} icon={ArrowRight}>Login as {role === "student" ? "Student" : "Teacher"}</PrimaryBtn>
        </form>
        <div style={{ marginTop: 18, padding: 14, borderRadius: 10, background: C.mist, fontSize: 12.5, color: C.slate, lineHeight: 1.6 }}>
          <strong style={{ color: C.ink }}>Demo access:</strong> student@demo.com / teacher@demo.com — any password works in this prototype.
        </div>
        <p style={{ textAlign: "center", marginTop: 24, fontSize: 14, color: C.slate }}>
          Don't have an account?{" "}
          <span onClick={() => go("signup")} style={{ color: C.blue, fontWeight: 600, cursor: "pointer" }}>Sign up</span>
        </p>
      </div>
    </AuthShell>
  );
}

export function SignupPage({ go, login }) {
  const [role, setRole] = useState("student");
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "", studentId: "", cls: "", subject: "", department: "" });
  const [error, setError] = useState("");
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    if (!form.name || !form.email || !form.password) { setError("Please fill in all required fields."); return; }
    if (form.password !== form.confirm) { setError("Passwords do not match."); return; }
    setError("");
    const acc = role === "student"
      ? { email: form.email, role, name: form.name, studentId: 1 }
      : { email: form.email, role, name: form.name, subject: form.subject || "General", department: form.department || "—" };
    login(acc);
    go(role === "student" ? "student-dashboard" : "teacher-dashboard");
  };

  return (
    <AuthShell side={{ title: "Set up in minutes, not a semester.", text: "Create a role-based account — students unlock a personal prediction dashboard, teachers unlock a full class risk board." }}>
      <div style={{ width: "100%", maxWidth: 420 }}>
        <div style={{ marginBottom: 26 }}>
          <h1 style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 26, margin: "0 0 8px" }}>Create your account</h1>
          <p style={{ color: C.slate, fontSize: 14 }}>Choose your role to get started.</p>
        </div>
        <RoleToggle role={role} setRole={setRole} />
        <form onSubmit={submit}>
          <TextField icon={User} label="Full name" value={form.name} onChange={set("name")} placeholder="Your full name" />
          <TextField icon={Mail} label="Email address" value={form.email} onChange={set("email")} placeholder="you@school.edu" />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <TextField icon={Lock} label="Password" toggle value={form.password} onChange={set("password")} placeholder="••••••••" />
            <TextField icon={Lock} label="Confirm password" toggle value={form.confirm} onChange={set("confirm")} placeholder="••••••••" />
          </div>
          {role === "student" ? (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <TextField icon={Hash} label="Student ID" value={form.studentId} onChange={set("studentId")} placeholder="CSE21-0XX" />
              <TextField icon={BookOpen} label="Class" value={form.cls} onChange={set("cls")} placeholder="CSE · 3rd Year" />
            </div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <TextField icon={BookOpen} label="Subject" value={form.subject} onChange={set("subject")} placeholder="Computer Science" />
              <TextField icon={Building2} label="Department" value={form.department} onChange={set("department")} placeholder="CSE" />
            </div>
          )}
          {error && <div style={{ background: `${C.red}12`, color: C.red, fontSize: 13, padding: "10px 14px", borderRadius: 9, margin: "10px 0" }}>{error}</div>}
          <PrimaryBtn type="submit" onClick={submit} style={{ width: "100%", marginTop: 8 }} icon={ArrowRight}>Create {role === "student" ? "student" : "teacher"} account</PrimaryBtn>
        </form>
        <p style={{ textAlign: "center", marginTop: 22, fontSize: 14, color: C.slate }}>
          Already have an account?{" "}
          <span onClick={() => go("login")} style={{ color: C.blue, fontWeight: 600, cursor: "pointer" }}>Login</span>
        </p>
      </div>
    </AuthShell>
  );
}
