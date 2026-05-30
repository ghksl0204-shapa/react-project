/*
    컴포넌트 내부에서 변경이 가능한 데이터 값을 관리해야하는 경우

    React에서는 화면에 표시하는 데이터, 변화해야하는 값, 상태 등등등 모두 State를 이용해서 관리
    예시 ) 숫자값, 문자값, 배열, 객체, 버튼을 클릭했는가? / 값이 null인가?
    모달을 열었는가? / 에러가 발생했는가? / 숫자값이 증가했는가? / 감소했는가?
    문자값이 작성되었는가? 배열에 요ㅕ소가 추가되었는가? 감소했는가? 객체가 생겨났나?
    속성이 존재하는가?

    함수형 컴포넌트에서는 State를 관리하기 위해서 useState라는 Hook을 사용함

    Hook: React 16.8버전부터 새롭게 추가된 기능
          React를 사용하면서 유용하게 사용할 수 있는 내장함수
*/

import { useState } from "react";
import UseHook from "../components/Chap04/UseHook";

const Chap04 = () => {
  // let num = 0;
  /*
  const arr = useState(0);
  const num = arr[0];
  const fn = arr[1];
  const arr = ["a", "b"];
  const [c, d] = arr;
  */

  const [num, setNum] = useState(0);
  // useState 훅 호출 시 배열이 반환됨 : 요소는 두 개
  // [인자값으로 전달한 값이 대입되어있는 변수, 변수값을 조작할 수 있는 setter]
  // 컴포넌트 내부에서 값을 사용해야하는 경우 무조건 state라는 것을 이용해야한다.
  // useState 호출시 반드시 인자값을 전달해야함 => 초기값
  // 문자, 숫자, 논리, 객체, 배열, undefined, NaN

  const plus = () => {
    // num++;
    setNum(num + 1);
  };
  /*
    버튼을 클릭했더니 setter를 이용해서 state를 변경하였더니 화면이 바뀜!!!
    컴포넌트가 재렌더링 되었기 때문에

    함수형컴포넌트는 State(상태)가 변경될때 마다 처음부터 다시 수행됨
    React는 가상 DOM이라는 기술을 사용하여 변경된 부분만 실제 DOM에 반영
    => 이 과정을 재렌더링이라고 표현함

    state가 바뀌었네? => 함수컴포넌트 다시 실행! => 실제 DOM == 가장 DOM 비교!
    ==> 바뀐부분만 다시 렌더링!! => 어? state가 바뀌었네 ~~ => 함수컵포넌트 다시 실행~~

    React의 재렌더링 조건

    1. setter를 이용한 state의 변경
    2. props값이 변경
    3. 재런더링된 컴포넌트의 모든 하위 컴포넌트
  */

  return (
    <>
      <h1>Count Button</h1>
      <br />
      <h3>{num}</h3> <br />
      <button onClick={plus} className="text-white">
        누르면 늘어남~~
      </button>
      <UseHook />
      <br />
    </>
  );
};

export default Chap04;
