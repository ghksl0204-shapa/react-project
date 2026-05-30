import { useNavigate } from "react-router-dom";

function Header() {
  const navi = useNavigate();

  return (
    <header className="bg-slate-900 h-16 flex items-center justify-between px-6">
      <div className="flex items-center gap-2 text-lg font-extrabold text-white tracking-tight">
        <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-sky-400 to-indigo-400" />
        devlog
      </div>
      <nav className="flex gap-1">
        <a
          onClick={() => navi("/")}
          className="text-sm font-medium text-sky-400 bg-slate-800 px-3 py-1.5 rounded-lg"
        >
          Home
        </a>
        <a
          onClick={() => navi("/notices")}
          className="text-sm font-medium text-slate-400 hover:bg-slate-800 hover:text-slate-200 px-3 py-1.5 rounded-lg"
        >
          공지사항
        </a>
        <a
          onClick={() => navi("/members")}
          className="text-sm font-medium text-slate-400 hover:bg-slate-800 hover:text-slate-200 px-3 py-1.5 rounded-lg"
        >
          멤버조회
        </a>
        <a
          onClick={() => navi("/rep")}
          className="text-sm font-medium text-slate-400 hover:bg-slate-800 hover:text-slate-200 px-3 py-1.5 rounded-lg"
        >
          댓글조회
        </a>
        <a
          onClick={() => navi("/busans")}
          className="text-sm font-medium text-slate-400 hover:bg-slate-800 hover:text-slate-200 px-3 py-1.5 rounded-lg"
        >
          부산의 맛집
        </a>
        <a
          onClick={() => navi("/attractions")}
          className="text-sm font-medium text-slate-400 hover:bg-slate-800 hover:text-slate-200 px-3 py-1.5 rounded-lg"
        >
          사진명소
        </a>
      </nav>
      <div className="flex items-center gap-2">
        <button className="text-sm text-slate-400 border border-slate-700 px-3 py-1.5 rounded-lg">
          Log in
        </button>
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-sky-400 to-indigo-400 flex items-center justify-center text-white text-xs font-bold">
          YK
        </div>
      </div>
    </header>
  );
}

export default Header;
