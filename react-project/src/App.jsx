import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import Chap01 from "./pages/Chap01";
import Chap02 from "./pages/Chap02";

import Header2 from "./pages/common/Header/Header";
import Footer2 from "./pages/common/Footer/Footer";
import { Routes, Route } from "react-router-dom";
import Chap03 from "./pages/Chap03";
import Chap04 from "./pages/Chap04";
import Chap05 from "./pages/Chap05";
import NoticeList from "./pages/Notice/NoticeList/NoticeList";
import ReplyList from "./pages/Notice/NoticeList/ReplyList";
import MemberList from "./pages/Notice/NoticeList/MemberList";
import MemberDetail from "./pages/Members/MemberDetail.jsx";
import Header from "./pages/common/Header/Header";
import Footer from "./pages/common/Footer/Footer";
import NoticeDetail from "./pages/Notice/NoticeDetail/NoticeDetail.jsx";
import Foods from "./pages/Busan/List/Foods.jsx";
import Food from "./pages/Busan/Detail/Food.jsx";
import AttractionList from "./pages/Attranction/List/AttractionList.jsx";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div>
        <Header />

        <Routes>
          <Route path="/" element={<h1>요기는 메인</h1>} />
          <Route path="/notices" element={<NoticeList />} />
          <Route path="/notices/:noticeNo" element={<NoticeDetail />} />
          <Route path="/rep" element={<ReplyList />} />
          <Route path="/members" element={<MemberList />} />
          <Route path="/members/:id" element={<MemberDetail />} />
          <Route path="/busans" element={<Foods />} />
          <Route path="/busans/:id" element={<Food />} />
          <Route path="/attractions/" element={<AttractionList />} />
          <Route path="/chap01" element={<Chap01 />} />
          <Route path="/chap02" element={<Chap02 />} />
          <Route path="/chap03" element={<Chap03 />} />
          <Route path="/chap04" element={<Chap04 />} />
          <Route path="/chap05" element={<Chap05 />} />

          <Route path="*" element={<h1>존재하지 않는 페이지입니다.</h1>} />
        </Routes>

        <Footer />
      </div>
    </>
  );
}

export default App;
