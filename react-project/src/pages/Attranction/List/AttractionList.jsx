import { useEffect, useState } from "react";
import {
  PhotoCard,
  PhotoGrid,
  PhotoImg,
  PhotoInfo,
  PhotoMetaRow,
  PhotoMoreButton,
  PhotoPlace,
  PhotoTitle,
  PhotoWrap,
} from "../styles/Attraction.style";
import axios, { Axios } from "axios";

const AttractionList = () => {
  const [page, setPage] = useState(1);
  const [attractions, setAttractions] = useState([]);

  useEffect(() => {
    axios
      .get(`http://localhost/api/attractions?page=${page}`)
      .then((result) => {
        console.log(result);
        setAttractions(result.data.response.body.items);
      });
  });

  return (
    <>
      <PhotoWrap>
        <PhotoTitle>관광사진 구경하기</PhotoTitle>
        <PhotoGrid>
          <PhotoCard>
            <PhotoImg />
            <PhotoInfo>
              <PhotoPlace>장소</PhotoPlace>
              <PhotoMetaRow>📅 날짜</PhotoMetaRow>
              <PhotoMetaRow>📍 주소</PhotoMetaRow>
            </PhotoInfo>
          </PhotoCard>
          <PhotoCard>
            <PhotoImg />
            <PhotoInfo>
              <PhotoPlace>장소</PhotoPlace>
              <PhotoMetaRow>📅 날짜</PhotoMetaRow>
              <PhotoMetaRow>📍 주소</PhotoMetaRow>
            </PhotoInfo>
          </PhotoCard>
          <PhotoCard>
            <PhotoImg />
            <PhotoInfo>
              <PhotoPlace>장소</PhotoPlace>
              <PhotoMetaRow>📅 날짜</PhotoMetaRow>
              <PhotoMetaRow>📍 주소</PhotoMetaRow>
            </PhotoInfo>
          </PhotoCard>
          <PhotoCard>
            <PhotoImg />
            <PhotoInfo>
              <PhotoPlace>장소</PhotoPlace>
              <PhotoMetaRow>📅 날짜</PhotoMetaRow>
              <PhotoMetaRow>📍 주소</PhotoMetaRow>
            </PhotoInfo>
          </PhotoCard>
        </PhotoGrid>
        <PhotoMoreButton>더 보기</PhotoMoreButton>
      </PhotoWrap>
    </>
  );
};

export default AttractionList;
