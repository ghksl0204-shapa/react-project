/*
    NO, TITLE, WRITER
*/
import styled from "styled-components";

export const StyledWrap = styled.div`
  width: 100%;
  box-sizing: border-box;
  min-height: 800px;
  height: auto;
  background-color: rgb(24, 55, 24);
`;

export const StyledTitle = styled.h1`
  font-size: 60px;
  color: white;
  padding-top: 100px;
  font-weight: 800;
  text-align: center;
  margin: 65px 0px;
  letter-spacing: 6px;
`;

export const InnerWrap = styled.div`
  width: 70%;
  margin: auto;
  border-radius: 15px;
  min-height: 500px;
  height: auto;
  background-color: #efede2;
  border: 2px solid #d7c119;
  padding: 30px;
`;

export const StyledCard = styled.div`
  width: 180px;
  height: 250px;
  margin: 10px 10px;
  padding: 10px;
  box-shadow: 0px 8px 11px rgba(0, 0, 0, 0.2);
  border-radius: 18px;
  display: inline-block;
  vertical-align: top;

  &:hover {
    cursor: pointer;
    opacity: 0.9;
  }
`;

export const StyledNo = styled.h4`
  font-size: 11px;
  font-weight: 600;
  color: red;
  margin: 40px;
  letter-spacing: 2px;
`;

export const StyledNoticeTitle = styled.h2`
  font-size: 21px;
  font-weight: 800;
  color: black;
  margin: 20px;
`;

export const StyledWriter = styled.p`
  font-size: 18px;
  font-weight: 700;
  color: brown;
`;
