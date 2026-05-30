const NAV_LINKS = ["Home", "About", "Project"];
const CONTACT_LINKS = ["GitHub", "LinkedIn", "Email"];
const SOCIAL_ICONS = [
  { icon: "brand-github", label: "GitHub", href: "#" },
  { icon: "brand-linkedin", label: "LinkedIn", href: "#" },
  { icon: "mail", label: "Email", href: "#" },
];

function FooterLogo() {
  return (
    <div>
      <div className="flex items-center gap-2 mb-3">
        <div
          className="w-[26px] h-[26px] rounded-md bg-amber-400 flex items-center
                        justify-center text-[13px] font-black text-stone-900"
        >
          K
        </div>
        <span className="text-base font-bold text-stone-50 tracking-tight">
          kdev
        </span>
      </div>
      <p className="text-[13px] text-stone-500 leading-relaxed mb-4">
        직접 만들고 기록하는
        <br />
        개인 개발 포트폴리오입니다.
      </p>
      <div className="flex gap-2">
        {SOCIAL_ICONS.map(({ icon, label, href }) => (
          <a
            key={icon}
            href={href}
            aria-label={label}
            className="w-8 h-8 rounded-lg bg-stone-800 border border-stone-700
                       flex items-center justify-center text-stone-400 text-[15px]
                       hover:text-amber-400 hover:border-amber-400 transition-colors"
          >
            <i className={`ti ti-${icon}`} aria-hidden="true" />
          </a>
        ))}
      </div>
    </div>
  );
}

function FooterCol({ title, links }) {
  return (
    <div>
      <p className="text-[11px] font-bold text-amber-400 tracking-widest uppercase mb-3">
        {title}
      </p>
      <ul className="flex flex-col gap-2.5">
        {links.map((link) => (
          <li key={link}>
            <a
              href="#"
              className="text-sm text-stone-500 hover:text-stone-300 transition-colors"
            >
              {link}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function FooterBottom() {
  return (
    <div className="flex items-center justify-between pt-5">
      <p className="text-xs text-stone-600">
        © 2025 <span className="text-amber-400">kdev</span>. All rights
        reserved.
      </p>
      <div className="flex gap-4">
        {["Privacy", "Terms"].map((item) => (
          <a
            key={item}
            href="#"
            className="text-xs text-stone-600 hover:text-stone-400 transition-colors"
          >
            {item}
          </a>
        ))}
      </div>
    </div>
  );
}

export default function Footer2() {
  return (
    <footer className="bg-stone-900 px-6 pt-10 pb-5">
      <div className="grid grid-cols-3 gap-8 pb-8 border-b border-stone-800">
        <FooterLogo />
        <FooterCol title="Navigation" links={NAV_LINKS} />
        <FooterCol title="Contact" links={CONTACT_LINKS} />
      </div>
      <FooterBottom />
    </footer>
  );
}
