import {
  StyledWrap,
  StyledTitle,
  InnerWrap,
  StyledCard,
  StyledNoticeTitle,
  StyledWriter,
  StyledNo,
} from "./NoticeList.styles";
import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const NoticeList = () => {
  //무엇을 작성해야하나 => 스프링 부트 서버로 요청을 보내는 코드
  const [notices, setNotices] = useState([]);
  useEffect(() => {
    /*
    fetch("http://localhost/api/notices")
      .then((response) => response.json()) 
      .then((data) => console.log(data));
    */
    axios.get("http://localhost/api/notices").then((data) => {
      console.log(data);
      setNotices(data.data);
    });
  }, []);

  const navi = useNavigate();

  return (
    <>
      <StyledWrap>
        <StyledTitle>공지사항</StyledTitle>

        <InnerWrap>
          {notices.length === 0 ? (
            <div>
              <StyledCard></StyledCard>
              <StyledCard></StyledCard>
              <StyledCard></StyledCard>
              <StyledCard></StyledCard>
              <StyledCard></StyledCard>
              <StyledCard></StyledCard>
            </div>
          ) : (
            notices.map((e) => {
              return (
                <StyledCard onClick={() => navi(`/notices/${e.noticeNo}`)}>
                  <StyledNo>{e.noticeNo}번 공지</StyledNo>
                  <StyledNoticeTitle>{e.noticeTitle}</StyledNoticeTitle>
                  <StyledWriter>{e.noticeWriter}</StyledWriter>
                </StyledCard>
              );
            })
          )}
        </InnerWrap>
      </StyledWrap>
    </>
  );
};

export default NoticeList;
