const NAV_LINKS = ["Home", "About", "Project"];

function Logo() {
  return (
    <div className="flex items-center gap-2">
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
  );
}

function NavLinks({ active }) {
  return (
    <nav className="flex gap-1.5">
      {NAV_LINKS.map((label) => (
        <a
          key={label}
          href="#"
          className={`text-sm font-medium px-3 py-1 rounded-md border transition-all
            ${
              active === label
                ? "text-amber-400 bg-stone-800 border-stone-600"
                : "text-stone-400 border-transparent hover:text-stone-50 hover:border-stone-600"
            }`}
        >
          {label}
        </a>
      ))}
    </nav>
  );
}

export default function Header2() {
  return (
    <header className="bg-stone-900 flex items-center justify-between px-6 h-[60px]">
      <Logo />
      <NavLinks active="Home" />
      <button
        className="text-amber-400 text-xs font-bold px-4 py-1.5 rounded-md
                         border-[1.5px] border-amber-400 hover:bg-amber-400/10 transition-colors"
      >
        Contact
      </button>
    </header>
  );
}
