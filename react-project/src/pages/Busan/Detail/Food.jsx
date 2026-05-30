import { useEffect, useState } from "react";
import {
  RestaurantDetailMap,
  RestaurantWrap,
  RestaurantDetailOther,
  RestaurantDetailDescription,
  RestaurantDetailImg,
  RestaurantMoreButton,
  RestaurantTitle,
} from "../styles/Foods.styles";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import Review from "../Review/Review";

const Food = () => {
  const { id } = useParams();
  const navi = useNavigate();
  const [load, isLoad] = useState(false);

  const [food, setFood] = useState({
    title: "",
    img: "",
    description: "",
    address: "",
    usageTime: "",
    lat: "",
    lng: "",
  });

  const [content, setContent] = useState("");
  const [rating, setRating] = useState("");
  const [success, setSuccess] = useState(true);

  const contentHandler = (e) => {
    setContent(e.target.value);
  };
  const ratingHandler = (e) => {
    setRating(e.target.value);
  };
  const submitHandler = (e) => {
    e.preventDefault();
    if (content.trim() === "") {
      alert("내용을 입력해주세요");
      return;
    }
    if (!Number(rating) || Number(rating) < 1 || Number(rating) > 5) {
      alert("별점은 1 ~ 5 사이의 값을 입력해주세요.");
      return;
    }

    axios
      .post(`http://localhost/api/busans/${id}/reviews`, {
        content: content,
        rating: rating,
      })
      .then((result) => {
        console.log(result);
        if (result.status === 201) {
          setContent("");
          setRating("");
          alert("리뷰 등록에 성공했습니다. 추카포카");
          setSuccess((success) => !success);
        }
      });
  };

  useEffect(() => {
    axios.get(`http://localhost/api/busans/${id}`).then((result) => {
      // console.log(result);
      const food = result.data.getFoodKr.item[0];
      //   console.log(food);
      setFood({
        title: food.MAIN_TITLE,
        img: food.MAIN_IMG_NORMAL,
        description: food.ITEMCNTNTS,
        address: food.ADDR1,
        usageTime: food.USAGE_DAY_WEEK_AND_TIME,
        lat: food.LAT,
        lng: food.LNG,
      });
      isLoad(true);
    });
  }, []);

  useEffect(() => {
    if (food.lat === "") return;
    var mapContainer = document.getElementById("map"), // 지도를 표시할 div
      mapOption = {
        center: new kakao.maps.LatLng(food.lat, food.lng), // 지도의 중심좌표
        level: 4, // 지도의 확대 레벨
      };

    var map = new kakao.maps.Map(mapContainer, mapOption); // 지도를 생성합니다

    var imageSrc =
        "https://t1.daumcdn.net/localimg/localimages/07/mapapidoc/marker_red.png", // 마커이미지의 주소입니다
      imageSize = new kakao.maps.Size(64, 69), // 마커이미지의 크기입니다
      imageOption = { offset: new kakao.maps.Point(27, 69) }; // 마커이미지의 옵션입니다. 마커의 좌표와 일치시킬 이미지 안에서의 좌표를 설정합니다.

    // 마커의 이미지정보를 가지고 있는 마커이미지를 생성합니다
    var markerImage = new kakao.maps.MarkerImage(
        imageSrc,
        imageSize,
        imageOption,
      ),
      markerPosition = new kakao.maps.LatLng(food.lat, food.lng); // 마커가 표시될 위치입니다

    // 마커를 생성합니다
    var marker = new kakao.maps.Marker({
      position: markerPosition,
      image: markerImage, // 마커이미지 설정
    });

    // 마커가 지도 위에 표시되도록 설정합니다
    marker.setMap(map);
  }, [food.lat]);

  if (!load) return <RestaurantTitle> 로 딩 중 ...</RestaurantTitle>;

  return (
    <>
      <RestaurantWrap>
        <RestaurantTitle>{food.title}</RestaurantTitle>
        <RestaurantDetailImg src={food.img} />
        <RestaurantDetailDescription>
          {food.description}
        </RestaurantDetailDescription>
        <RestaurantDetailOther>{food.address}</RestaurantDetailOther>
        <RestaurantDetailOther>{food.usageTime}</RestaurantDetailOther>
        <RestaurantDetailMap id="map"></RestaurantDetailMap>
        <RestaurantMoreButton onClick={() => navi(-1)}>
          뒤로가기
        </RestaurantMoreButton>
      </RestaurantWrap>
      <div
        style={{
          width: "80%",
          margin: "auto",
          height: "120px",
          border: "1px solid black",
          borderRadius: "20px",
        }}
      >
        <form onSubmit={submitHandler}>
          후기 작성 :
          <input
            type="text"
            placeholder="음식은 어떠셨나요?"
            onChange={contentHandler}
            value={content}
          />
          <hr />
          별점 선택 :
          <input
            type="number"
            min="1"
            max="5"
            placeholder="별점"
            value={rating}
            onChange={ratingHandler}
          />
          <hr />
          <button style={{ border: "1px solid white" }}>후기남기기</button>
        </form>
      </div>

      <Review id={id} success={success} />
    </>
  );
};

export default Food;
