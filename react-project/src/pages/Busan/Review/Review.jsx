import { useState, useEffect } from "react";
import axios from "axios";

const Review = (props) => {
  // console.log(props.id);
  // 오늘의 실습 :
  // 1번 OpenApi 찾기(지도 써먹을 수 있게 위도 경도 있는거 찾으면 좋음)
  // 2번 OpenApi BootBackendServer로 요청보내서 응답받은 데이터 리액트단에 뿌리기
  // 3번 나만의 테이블 만들기
  // 4번 테이블에 CR할 수 있는 API만들어서 구현하기
  const [review, setReview] = useState([]);
  useEffect(() => {
    axios
      .get(`http://localhost/api/busans/${props.id}/reviews`)
      .then((result) => {
        // console.log(result);
        setReview([...result.data]);
      });
  }, [props.success]);

  const [updateReview, setUpdateReview] = useState({
    content: "",
    rating: "",
  });
  const [status, setStatus] = useState(null);

  const updateHandler = (e, i) => {
    console.log(e);
    setUpdateReview({
      content: e.content,
      rating: e.rating,
    });
    setStatus(i);
  };

  useEffect(() => {
    console.log(updateReview);
  }, [updateReview]);

  return (
    <>
      {review.length != 0 ? (
        review.map((e, i) => {
          return (
            <div style={{ width: "80%", margin: "auto" }} key={i}>
              <hr />
              <h4>{e.content}</h4>
              <h5>{e.createDate}</h5>
              <h5>별점 : {e.rating}</h5>
              {!status && (
                <button
                  onClick={() => updateHandler(e, i)}
                  style={{ border: "1px solid white" }}
                >
                  수정하기
                </button>
              )}

              {status === i && (
                <>
                  <input
                    onChange={(e) => {
                      setUpdateReview({
                        ...updateReview,
                        content: e.target.value,
                      });
                    }}
                    type="text"
                    value={updateReview.content}
                  />{" "}
                  <br />
                  <input
                    onChange={(e) => {
                      setUpdateReview({
                        ...updateReview,
                        rating: e.target.value,
                      });
                    }}
                    type="number"
                    value={updateReview.rating}
                  />
                  <button style={{ border: "1px solid white" }}>
                    수정하기
                  </button>
                </>
              )}
            </div>
          );
        })
      ) : (
        <h2>리뷰가 존재하지 않습니다.</h2>
      )}
    </>
  );
};

export default Review;
