import React, { useMemo, useRef, useState, useEffect } from "react";

/**
 * One‑Page Developer Portfolio
 * — Stack: React + Tailwind CSS (no external UI deps)
 * — Sections: Hero, About, Skills, Projects, Leadership, Contact
 * — Features: Sticky top nav, scroll spy, smooth scroll, dark mode, responsive cards
 *
 * How to use:
 * 1) Drop this component into your React app (e.g., src/Portfolio.jsx) and export default.
 * 2) Ensure Tailwind is set up. (In CRA/Vite, include @tailwind base; @tailwind components; @tailwind utilities;)
 * 3) Render <Portfolio /> anywhere (e.g., in App.jsx).
 * 4) Edit the `profile`, `skills`, and `projects` data below.
 */

const profile = {
  name: "배 서우",
  role: "Spring Boot 백엔드 개발자",
  tagline:
    "목표를 향해 끈기 있게 달려가는 백엔드 개발자. 공과 사를 명확히 구분하고 한 가지에 차분히 몰입합니다.",
  summary:
    "컴퓨터공학 전공 기반으로 Spring Boot, JPA, JWT 인증, 파일 업로드/페이징, REST API 설계 경험을 보유했습니다. React 프론트엔드 연동과 JSP/Servlet 기반 보드 구축 경험까지 갖춘, 백엔드 중심의 풀스택 지향형 신입 개발자입니다. 팀장으로서 프로젝트를 주도하며 코드 리뷰와 팀원 독려를 통해 완성도를 높였습니다.",
  links: {
    github: "https://github.com/AppleMoon98",
    blog: "https://mangshyu.tistory.com/",
    email: "mailto:gupal_kang@naver.com",
    resume: "#" // PDF 링크 또는 저장소 링크
  }
};

const skills = {
  languages: ["Java", "JavaScript", "SQL"],
  backend: ["Spring Boot", "JPA/Hibernate", "Spring Security", "JWT", "QueryDSL"],
  frontend: ["React", "React Router", "Tailwind CSS"],
  infra: ["MySQL", "AWS EC2/S3", "GitHub Actions", "Docker"],
  etc: ["REST API", "테스트 코드(JUnit)", "ERD 설계", "협업(Jira/GitHub/Slack)"]
};

const projects = [
  {
    title: "Mallppang Project",
    period: "2025.08 - 2025.10",
    team: "Team / 팀장(백엔드 리드)",
    stack: ["Spring Boot", "JPA", "JWT", "MySQL", "React", "Tailwind"],
    desc:
      "상품 CRUD, 이미지 업로드(썸네일), 페이징, JWT 인증/인가, React 연동을 구현한 직거래 서비스.",
    highlights: [
      "DTO + Service + Repository 계층 설계로 유지보수성 강화",
      "JPA EntityGraph/페치 전략으로 N+1 최소화",
      "멀티파트 업로드 및 썸네일 처리 유틸 구현(CustomFileUtil)"
    ],
    links: {
      repo: "https://github.com/your-id/mallppang",
      demo: "#"
    }
  },
  {
    title: "BoardWEB Board",
    period: "2025.06",
    team: "Solo",
    stack: ["JSP/Servlet", "JDBC", "JSTL"],
    desc:
      "전통적인 Java EE 스택으로 CRUD 게시판을 구현하며 MVC 패턴과 JDBC 자원 관리에 대한 이해를 확립.",
    highlights: [
      "DAO/VO 분리, 커넥션 유틸(JDBCUtil)로 중복 제거",
      "페이징/검색 로직 자체 구현",
      "Spring 전환 대비 구조 학습"
    ],
    links: {
      repo: "https://github.com/your-id/boardweb",
      demo: "#"
    }
  },
  {
    title: "Frontend SPA (Products)",
    period: "2025.07",
    team: "Solo",
    stack: ["React", "React Router", "Lazy/Suspense"],
    desc:
      "React Router 기반 라우팅, lazy-loading, 레이아웃/메뉴 컴포넌트 구조화. 백엔드 API 연동 전제의 SPA 골격.",
    highlights: [
      "라우트 코드 스플리팅 및 Fallback UI",
      "기본 레이아웃/네비게이션 컴포넌트화",
      "API 연동을 고려한 상태/쿼리 파라미터 처리"
    ],
    links: {
      repo: "https://github.com/your-id/frontend-spa",
      demo: "#"
    }
  }
];

const navItems = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "leadership", label: "Leadership" },
  { id: "contact", label: "Contact" }
];

function useScrollSpy(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const handler = () => {
      let current = ids[0];
      ids.forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= 120 && rect.bottom >= 120) current = id;
      });
      setActive(current);
    };
    window.addEventListener("scroll", handler, { passive: true });
    handler();
    return () => window.removeEventListener("scroll", handler);
  }, [ids]);
  return active;
}

function Badge({ children }) {
  return (
    <span className="inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium">
      {children}
    </span>
  );
}

function SectionTitle({ title, subtitle }) {
  return (
    <div className="mb-6">
      <h2 className="text-2xl md:text-3xl font-bold">{title}</h2>
      {subtitle && (
        <p className="mt-2 text-sm md:text-base opacity-80 leading-relaxed">{subtitle}</p>
      )}
    </div>
  );
}

function ProjectCard({ p }) {
  return (
    <div className="rounded-2xl border p-5 shadow-sm hover:shadow-md transition">
      <div className="flex flex-wrap items-center gap-2 mb-2">
        <h3 className="text-lg font-semibold mr-2">{p.title}</h3>
        <Badge>{p.period}</Badge>
        <Badge>{p.team}</Badge>
      </div>
      <p className="mb-3 opacity-90 leading-relaxed">{p.desc}</p>
      <div className="flex flex-wrap gap-2 mb-3">
        {p.stack.map((s) => (
          <span key={s} className="rounded-xl bg-black/5 dark:bg-white/10 text-xs px-2 py-1">
            {s}
          </span>
        ))}
      </div>
      <ul className="list-disc ml-5 space-y-1 mb-4 text-sm">
        {p.highlights.map((h, i) => (
          <li key={i}>{h}</li>
        ))}
      </ul>
      <div className="flex gap-3">
        {p.links.repo && (
          <a
            href={p.links.repo}
            className="rounded-xl border px-3 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/10"
            target="_blank" rel="noreferrer"
          >
            GitHub
          </a>
        )}
        {p.links.demo && (
          <a
            href={p.links.demo}
            className="rounded-xl border px-3 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/10"
            target="_blank" rel="noreferrer"
          >
            Demo
          </a>
        )}
      </div>
    </div>
  );
}

export default function Portfolio() {
  const [dark, setDark] = useState(true);
  const ids = useMemo(() => navItems.map((n) => n.id), []);
  const active = useScrollSpy(ids);

  const handleScroll = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.pageYOffset - 80;
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <div className={dark ? "dark" : ""}>
      <div className="min-h-screen bg-white text-gray-900 dark:bg-gray-950 dark:text-gray-100">
        {/* Top Nav */}
        <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-white/70 supports-[backdrop-filter]:dark:bg-gray-950/60 border-b">
          <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
            <button
              onClick={() => handleScroll("hero")}
              className="text-base md:text-lg font-bold tracking-tight"
            >
              {profile.name}
            </button>
            <div className="hidden md:flex items-center gap-2">
              {navItems.map((n) => (
                <button
                  key={n.id}
                  onClick={() => handleScroll(n.id)}
                  className={`rounded-xl px-3 py-2 text-sm transition ${active === n.id
                      ? "bg-gray-900 text-white dark:bg-white dark:text-gray-900"
                      : "hover:bg-black/5 dark:hover:bg-white/10"
                    }`}
                >
                  {n.label}
                </button>
              ))}
              <button
                onClick={() => setDark((d) => !d)}
                className="ml-2 rounded-xl border px-3 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/10"
                aria-label="Toggle dark mode"
              >
                {dark ? "Light" : "Dark"}
              </button>
            </div>
          </nav>
        </header>

        {/* Hero */}
        <section id="hero" className="mx-auto max-w-6xl px-4 pb-16 pt-14 md:pt-20">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs mb-4">
                <span>백엔드 중심 풀스택 지향</span>
                <span className="opacity-70">Spring Boot · React</span>
              </div>
              <h1 className="text-3xl md:text-5xl font-extrabold leading-tight tracking-tight">
                {profile.role}
              </h1>
              <p className="mt-4 text-base md:text-lg opacity-90 leading-relaxed">
                {profile.tagline}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={profile.links.github} target="_blank" rel="noreferrer" className="rounded-2xl border px-4 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/10">GitHub</a>
                <a href={profile.links.blog} target="_blank" rel="noreferrer" className="rounded-2xl border px-4 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/10">Blog</a>
                <a href={profile.links.resume} target="_blank" rel="noreferrer" className="rounded-2xl border px-4 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/10">Resume</a>
                <a href={profile.links.email} className="rounded-2xl border px-4 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/10">Contact</a>
              </div>
            </div>
            <div className="md:justify-self-end">
              <div className="aspect-video w-full md:w-[460px] rounded-3xl border shadow-sm flex items-center justify-center">
                <span className="text-sm opacity-70">프로필/프로젝트 썸네일 이미지를 넣어보세요</span>
              </div>
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="mx-auto max-w-6xl px-4 py-14">
          <SectionTitle title="About Me" subtitle="몰입·집중 · 공사 구분 · 문제 해결 중심" />
          <p className="leading-relaxed opacity-90">
            {profile.summary}
          </p>
        </section>

        {/* Skills */}
        <section id="skills" className="mx-auto max-w-6xl px-4 py-14">
          <SectionTitle title="Skills" subtitle="핵심 기술 스택 및 협업 역량" />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <SkillGroup title="Languages" items={skills.languages} />
            <SkillGroup title="Backend" items={skills.backend} />
            <SkillGroup title="Frontend" items={skills.frontend} />
            <SkillGroup title="Infra/DB/DevOps" items={skills.infra} />
            <SkillGroup title="Etc." items={skills.etc} />
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="mx-auto max-w-6xl px-4 py-14">
          <SectionTitle title="Projects" subtitle="대표 프로젝트 2–3개를 깊이 있게" />
          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((p) => (
              <ProjectCard key={p.title} p={p} />
            ))}
          </div>
        </section>

        {/* Leadership */}
        <section id="leadership" className="mx-auto max-w-6xl px-4 py-14">
          <SectionTitle title="Leadership" subtitle="팀장 경험 · 코드 리뷰 · 팀원 독려" />
          <ul className="list-disc ml-5 space-y-2 opacity-90">
            <li>팀장으로 프로젝트 일정/범위/품질을 관리하고, 백엔드 핵심 모듈을 직접 설계/구현.</li>
            <li>주기적인 코드 리뷰로 코딩 컨벤션 정립 및 기술 부채 최소화.</li>
            <li>Jira/Slack/GitHub를 활용하여 태스크 추적, PR 리뷰, 이슈 기반 협업 체계 구축.</li>
          </ul>
        </section>

        {/* Contact */}
        <section id="contact" className="mx-auto max-w-6xl px-4 py-14">
          <SectionTitle title="Contact" subtitle="협업과 기회를 환영합니다" />
          <div className="rounded-2xl border p-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <Item label="Email" value={profile.links.email.replace("mailto:", "")} href={profile.links.email} />
                <Item label="GitHub" value={profile.links.github} href={profile.links.github} />
                <Item label="Blog" value={profile.links.blog} href={profile.links.blog} />
                <Item label="Resume" value={profile.links.resume} href={profile.links.resume} />
              </div>
              <div className="text-sm opacity-80 leading-relaxed">
                빠르게 적응하고 끝까지 책임지는 태도로 팀과 서비스 성장에 기여하겠습니다.
                프로젝트·협업 관련 문의는 언제든 환영합니다.
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="mx-auto max-w-6xl px-4 py-10 opacity-70 text-sm">
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </footer>
      </div>
    </div>
  );
}

function SkillGroup({ title, items }) {
  return (
    <div className="rounded-2xl border p-5">
      <h4 className="mb-3 font-semibold">{title}</h4>
      <div className="flex flex-wrap gap-2">
        {items.map((it) => (
          <span key={it} className="rounded-xl bg-black/5 dark:bg-white/10 px-2 py-1 text-xs">
            {it}
          </span>
        ))}
      </div>
    </div>
  );
}

function Item({ label, value, href }) {
  return (
    <div className="flex items-center gap-3">
      <span className="shrink-0 w-24 text-xs uppercase tracking-wide opacity-70">{label}</span>
      {href ? (
        <a href={href} target="_blank" rel="noreferrer" className="truncate hover:underline">
          {value}
        </a>
      ) : (
        <span className="truncate">{value}</span>
      )}
    </div>
  );
}
