import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  InnerWrap,
  StyledNo,
  StyledTitle,
  StyledWrap,
  StyledWriter,
} from "../NoticeList/NoticeList.styles";

const NoticeDetail = () => {
  const [notice, setNotice] = useState({
    noticeNo: "",
    noticeTitle: "",
    noticeContent: "",
    noticeWriter: "",
    createDate: "",
  });
  const [load, isLoad] = useState(false);

  const { noticeNo } = useParams();

  useEffect(() => {
    axios.get(`http://localhost/api/notices/${noticeNo}`).then((res) => {
      console.log(res);
      const obj = res.data;
      setNotice({
        noticeNo: obj.noticeNo,
        noticeTitle: obj.noticeTitle,
        noticeContent: obj.noticeContent,
        noticeWriter: obj.noticeWriter,
        createDate: obj.createDate,
      });
      isLoad(true);
    });
  }, [noticeNo]);

  if (!load) {
    return (
      <StyledWrap>
        <StyledTitle>게시글을 조회중입니다...</StyledTitle>
      </StyledWrap>
    );
  }

  return (
    <>
      <StyledWrap>
        <InnerWrap>
          <StyledTitle>
            {notice.noticeNo} | {notice.noticeTitle}
          </StyledTitle>
          <StyledWriter>작성자 : {notice.noticeWriter}</StyledWriter>
          <StyledWriter>내용 : {notice.noticeContent}</StyledWriter>
          <StyledNo>작성일 : {notice.createDate}</StyledNo>
        </InnerWrap>
      </StyledWrap>
    </>
  );
};

export default NoticeDetail;
