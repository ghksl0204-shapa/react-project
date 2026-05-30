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

const MemberList = () => {
  //무엇을 작성해야하나 => 스프링 부트 서버로 요청을 보내는 코드
  const [notices, setNotices] = useState([]);
  const navi = useNavigate();
  useEffect(() => {
    /*
    fetch("http://localhost/api/notices")
      .then((response) => response.json()) 
      .then((data) => console.log(data));
    */
    axios.get("http://localhost/api/members").then((data) => {
      console.log(data);
      setNotices(data.data);
    });
  }, []);

  return (
    <>
      <StyledWrap>
        <StyledTitle>멤버목록</StyledTitle>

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
                <StyledCard
                  onClick={() => navi(`/members/${e.userId}`)}
                  key={e.userId}
                >
                  <StyledNo>아이디 : {e.userId}</StyledNo>
                  <StyledNoticeTitle>이름 : {e.userName}</StyledNoticeTitle>
                  <StyledWriter>이메일 : {e.eamil}</StyledWriter>
                </StyledCard>
              );
            })
          )}
        </InnerWrap>
      </StyledWrap>
    </>
  );
};

export default MemberList;
