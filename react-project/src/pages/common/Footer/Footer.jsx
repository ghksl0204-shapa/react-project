function Footer() {
  return (
    <footer className="bg-slate-900 px-8 pt-10 pb-6">
      {/* 상단 4컬럼 영역 */}
      <div className="grid grid-cols-4 gap-8 pb-8 border-b border-slate-800">
        {/* 브랜드 + 소개 + 소셜 */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-sky-400 to-indigo-400" />
            <span className="text-lg font-extrabold text-slate-50 tracking-tight">
              devlog
            </span>
          </div>
          <p className="text-sm text-slate-500 leading-relaxed mb-5">
            개발자의 기록과 생각을 담은
            <br />
            개인 포트폴리오 블로그입니다.
          </p>
          <div className="flex gap-2">
            {["github", "linkedin", "twitter", "mail"].map((icon) => (
              <a
                key={icon}
                href="#"
                className="w-9 h-9 rounded-lg bg-slate-800 border border-slate-700
                           flex items-center justify-center text-slate-400
                           hover:bg-slate-700 hover:text-slate-200 transition-colors"
              >
                <i
                  className={`ti ti-brand-${icon === "mail" ? "" : ""}${icon}`}
                />
              </a>
            ))}
          </div>
        </div>

        {/* 링크 컬럼 공통 컴포넌트 */}
        {[
          {
            title: "Navigation",
            links: ["Home", "About", "Projects", "Contact"],
          },
          {
            title: "Projects",
            links: ["Todo App", "Weather App", "Blog CMS", "더 보기 →"],
          },
          {
            title: "Tech Stack",
            links: ["React", "TypeScript", "Tailwind CSS", "Node.js"],
          },
        ].map(({ title, links }) => (
          <div key={title}>
            <p className="text-xs font-bold text-slate-200 uppercase tracking-widest mb-4">
              {title}
            </p>
            <ul className="flex flex-col gap-2.5">
              {links.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-sm text-slate-500 hover:text-slate-400 transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* 하단 카피라이트 */}
      <div className="flex items-center justify-between pt-5">
        <p className="text-xs text-slate-500">
          © 2025 <span className="text-sky-400">devlog</span>. All rights
          reserved.
        </p>
        <div className="flex gap-5">
          {["Privacy", "Terms", "Sitemap"].map((item) => (
            <a
              key={item}
              href="#"
              className="text-xs text-slate-500 hover:text-slate-400 transition-colors"
            >
              {item}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

export default Footer;
