import { useMemo } from "react";

// ====== DATA ======
const profile = {
  name: "배 서우",
  role: "백엔드 개발자",
  summary:
    "컴퓨터공학 전공 기반의 백엔드 중심 풀스택 지향.<br/>Spring Boot·JPA·JWT·REST API·파일 업로드/페이징 구현 경험과<br/>팀장 리더십으로 생산성을 개선했습니다.",
  links: {
    github: "https://github.com/AppleMoon98",
    resume: "/resume.pdf",
    email: "mailto:gupal_kang@naver.com"
  }
};

const achievements = [
  { value: "30%", label: "Dev Time ↓", desc: "계층화 설계·코드 리뷰로 일정 30% 단축", color: "from-green-500 to-emerald-500" },
  { value: "80%", label: "N+1 ↓", desc: "EntityGraph·Fetch 전략으로 N+1 80% 감소", color: "from-sky-500 to-blue-500" },
  { value: "99.9%", label: "Stable Upload", desc: "CustomFileUtil로 업로드 안정성 확보", color: "from-amber-500 to-orange-500" }
];

const skillLevels = [
  { name: "Java", level: 95, color: "bg-emerald-500" },
  { name: "Spring Boot", level: 95, color: "bg-emerald-500" },
  { name: "JPA/Hibernate", level: 90, color: "bg-sky-500" },
  { name: "JWT/Security", level: 90, color: "bg-sky-500" },
  { name: "React", level: 60, color: "bg-indigo-500" },
  { name: "AWS EC2/S3", level: 50, color: "bg-amber-500" }
];

const skills = [
  "Java", "Spring Boot", "JPA", "JWT", "React", "MySQL", "AWS", "REST API", "페이징", "파일 업로드"
];

const strengths = [
  { icon: "🎓", text: "컴퓨터공학 전공" },
  { icon: "🧭", text: "팀장·코드 리뷰" },
  { icon: "🎯", text: "공사 구분·집중 몰입" },
  { icon: "🛠", text: "문제 해결·재발 방지" }
];

const projects = [
  {
    title: "Mallpang Project",
    period: "2025.07-08",
    role: "팀장/백엔드 리드",
    stack: ["Spring Boot", "JPA", "JWT", "React", "MySQL"],
    desc: "상품 CRUD, JWT 인증/인가, 이미지 업로드(썸네일), 페이징. React 연동.",
    outcome: "일정 30% 단축 · 쿼리 최적화로 성능 20%+",
    links: { repo: "https://github.com/your-id/mallppang", demo: "#" }
  },
  {
    title: "BoardWEB 게시판",
    period: "2025.06",
    role: "개인",
    stack: ["JSP/Servlet", "JDBC", "JSTL"],
    desc: "전통 Java EE 기반 CRUD · MVC 분리 · 커넥션 유틸.",
    outcome: "Spring 전환 대비 구조 이해",
    links: { repo: "https://github.com/AppleMoon98/BoardWEB", demo: "#" }
  },
  {
    title: "Frontend SPA (Products)",
    period: "2025.08",
    role: "개인",
    stack: ["React", "Router", "Lazy/Suspense"],
    desc: "라우팅/코드 스플리팅·레이아웃 구성 · API 연동 전제.",
    outcome: "프론트 구조화 및 연동 기반 확보",
    links: { repo: "https://github.com/your-id/frontend-spa", demo: "#" }
  }
];

// ====== UI HELPERS ======
function Badge({ children }) {
  return (
    <span className="inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium">
      {children}
    </span>
  );
}

function LevelBar({ name, level, color }) {
  return (
    <div>
      <div className="flex justify-between text-sm mb-1"><span>{name}</span><span>{level}%</span></div>
      <div className="h-2 rounded-full bg-gray-200/70 dark:bg-gray-800">
        <div className={`h-2 rounded-full ${color}`} style={{ width: `${level}%` }} />
      </div>
    </div>
  );
}

function Radial({ label, value, track="#e5e7eb", fill="#10b981" }) {
  const deg = Math.round((value / 100) * 360);
  const style = {
    background: `conic-gradient(${fill} ${deg}deg, ${track} ${deg}deg)`
  };
  return (
    <div className="flex flex-col items-center">
      <div className="w-24 h-24 rounded-full" style={style}>
        <div className="w-24 h-24 rounded-full p-2">
          <div className="w-full h-full rounded-full bg-white dark:bg-gray-950 flex items-center justify-center text-sm font-semibold">
            {value}%
          </div>
        </div>
      </div>
      <div className="mt-2 text-xs opacity-80">{label}</div>
    </div>
  );
}

function Achievement({ a }) {
  return (
    <div className={`rounded-2xl border p-5 shadow-sm bg-gradient-to-br ${a.color} text-white` }>
      <div className="text-3xl font-extrabold">{a.value}</div>
      <div className="text-xs uppercase tracking-wide opacity-95">{a.label}</div>
      <div className="mt-2 text-sm opacity-95">{a.desc}</div>
    </div>
  );
}

function ProjectCard({ p }) {
  return (
    <div className="rounded-2xl border p-5 bg-white/70 dark:bg-gray-900/60 shadow-sm hover:shadow-md transition">
      <div className="flex items-center gap-2 mb-1">
        <h3 className="text-lg font-semibold">{p.title}</h3>
        <Badge>{p.period}</Badge>
        <Badge>{p.role}</Badge>
      </div>
      <p className="opacity-90 text-sm mb-2">{p.desc}</p>
      <div className="flex flex-wrap gap-1.5 mb-3">
        {p.stack.map(s => (
          <span key={s} className="rounded-xl bg-black/5 dark:bg-white/10 text-xs px-2 py-1">{s}</span>
        ))}
      </div>
      <div className="text-sm font-medium text-emerald-600 dark:text-emerald-400 mb-3">{p.outcome}</div>
      <div className="flex gap-3 text-sm">
        {p.links.repo && <a className="rounded-xl border px-3 py-1.5 hover:bg-black/5 dark:hover:bg-white/10" href={p.links.repo} target="_blank" rel="noreferrer">GitHub</a>}
        {p.links.demo && <a className="rounded-xl border px-3 py-1.5 hover:bg-black/5 dark:hover:bg-white/10" href={p.links.demo} target="_blank" rel="noreferrer">Demo</a>}
      </div>
    </div>
  );
}

// ====== PAGE ======
export default function Portfolio() {
  const coreRadials = useMemo(() => ([
    { label: skillLevels[1].name, value: skillLevels[1].level, fill: "#10b981" },
    { label: skillLevels[2].name, value: skillLevels[2].level, fill: "#0ea5e9" },
    { label: skillLevels[4].name, value: skillLevels[4].level, fill: "#6366f1" }
  ]), []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 dark:from-gray-950 dark:to-gray-900 text-gray-900 dark:text-gray-100">
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-100/60 via-white dark:from-emerald-900/20 dark:via-gray-900 to-transparent" />
        <div className="relative mx-auto max-w-6xl px-6 pt-16 pb-10 grid md:grid-cols-2 gap-10 items-center">
          {/* Left: Text */}
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs mb-4 bg-white/60 dark:bg-gray-900/40 backdrop-blur">
              <span>Backend‑first</span>
              <span className="opacity-70">Spring Boot · React</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-extrabold leading-tight tracking-tight">
              {profile.name} <span className="text-emerald-600">|</span> {profile.role}
            </h1>
            <p className="mt-4 text-base md:text-lg opacity-90 leading-relaxed" dangerouslySetInnerHTML={{ __html: profile.summary }} />
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={profile.links.github} target="_blank" rel="noreferrer" className="rounded-2xl border px-4 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/10">GitHub</a>
              <a href={profile.links.resume} className="rounded-2xl border px-4 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/10">Resume</a>
              <a href={profile.links.email} className="rounded-2xl bg-emerald-600 text-white px-4 py-2 text-sm hover:opacity-90">Contact</a>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {skills.map(s => (
                <span key={s} className="rounded-full bg-black/5 dark:bg-white/10 px-3 py-1 text-xs">{s}</span>
              ))}
            </div>
          </div>
          {/* Right: Visual */}
          <div className="rounded-3xl border p-6 bg-white/60 dark:bg-gray-900/60 shadow-sm">
            <h3 className="text-base font-semibold mb-4">Core Skills</h3>
            <div className="grid grid-cols-3 gap-6 mb-6">
              {coreRadials.map(r => (
                <Radial key={r.label} label={r.label} value={r.value} fill={r.fill} />
              ))}
            </div>
            <div className="space-y-3">
              {skillLevels.map(s => (
                <LevelBar key={s.name} name={s.name} level={s.level} color={s.color} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ACHIEVEMENTS */}
      <section className="mx-auto max-w-6xl px-6 py-10">
        <div className="grid md:grid-cols-3 gap-5">
          {achievements.map(a => <Achievement key={a.label} a={a} />)}
        </div>
      </section>

      {/* PROJECTS */}
      <section className="mx-auto max-w-6xl px-6 py-10">
        <div className="mb-6">
          <h2 className="text-2xl md:text-3xl font-bold">Projects</h2>
          <p className="mt-2 text-sm md:text-base opacity-80">대표 프로젝트 2–3개를 깊이 있게. 기술 스택과 성과를 함께 제시합니다.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map(p => <ProjectCard key={p.title} p={p} />)}
        </div>
      </section>

      {/* STRENGTHS */}
      <section className="mx-auto max-w-6xl px-6 py-10">
        <div className="rounded-3xl border p-6 bg-white/70 dark:bg-gray-900/60">
          <h2 className="text-2xl font-bold mb-4">Strengths</h2>
          <div className="flex flex-wrap gap-3">
            {strengths.map(s => (
              <span key={s.text} className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-sm">
                <span>{s.icon}</span>
                <span>{s.text}</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <footer className="mx-auto max-w-6xl px-6 py-12">
        <div className="rounded-3xl border p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="text-lg font-semibold">협업과 기회를 환영합니다</div>
            <div className="opacity-80 text-sm">빠르게 적응하고 끝까지 책임지는 태도로 서비스 안정성과 확장성에 기여하겠습니다.</div>
          </div>
          <div className="flex gap-3">
            <a href={profile.links.github} target="_blank" rel="noreferrer" className="rounded-xl border px-4 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/10">GitHub</a>
            <a href={profile.links.resume} className="rounded-xl border px-4 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/10">Resume</a>
            <a href={profile.links.email} className="rounded-xl bg-emerald-600 text-white px-4 py-2 text-sm hover:opacity-90">Email</a>
          </div>
        </div>
        <div className="mt-6 opacity-60 text-sm">© {new Date().getFullYear()} {profile.name}. All rights reserved.</div>
      </footer>
    </div>
  );
}
