import "../styles/Test.css";
import score1Img from "../assets/images/score-1.png";
import score2Img from "../assets/images/score-2.png";
import score3Img from "../assets/images/score-3.png";
import score4Img from "../assets/images/score-4.png";
import { useState } from "react";
import { useSelectionStore } from "../store/selections";

const images = Object.values(
  import.meta.glob("../assets/images/test-0*.png", {
    eager: true,
    query: "?url",
    import: "default",
  }),
) as string[];

function TestComponent() {
  const [previousPageImg] = useState(() => images[randInt()]);
  const [nextPageImg] = useState(() => images[randInt()]);

  const selection = useSelectionStore((s) => s.selections[index]);
  const renew = useSelectionStore((s) => s.renew);

  const [index, setIndex]: [number, Function] = useState(1);
  const question: string[] = [
    "시험기간임을 알고 공부하려다가도 계속해서 릴스를 넘긴다.",
    "스마트폰이 손에 없거나 알림이 울리지 않으면 괜히 불안하거나 허전하다.",
    "공부나 할 일, 숙제를 미루고 화면을 보는 시간이 늘어나고 있다.",
    '내일까지 할 일이 있었는데 "이거 하나만 보고 한다"가 어느새 잘 시간이 된 적이 있다.',
    "가족이나 친구와 대화할 때, 혹은 밥을 먹을 때도 화면을 확인하게 된다.",
    "폰을 안 보고 공부하겠다고 앱을 지웠다가, 며칠 뒤 다시 설치하거나 웹을 통해 사용하게 된다.",
    "영상을 오래 본 뒤에 기분이 상쾌하기 보다 피곤하거나 멍하고 짜증이 난다.",
    "주변에서 스마트폰이나 게임 시간을 줄이라는 말을 들은 적이 있다.",
  ];

  return (
    <>
      <div className="topPage">
        <h1>{index}</h1>
      </div>
      <div className="middlePage">
        <h4>{question[index - 1]}</h4>
        <img
          className={`score-1 ${selection == 1 ? "wiggle" : ""}`}
          src={score1Img}
        />
        <img
          className={`score-2 ${selection == 2 ? "wiggle" : ""}`}
          src={score2Img}
        />
        <img
          className={`score-3 ${selection == 3 ? "wiggle" : ""}`}
          src={score3Img}
        />
        <img
          className={`score-4 ${selection == 4 ? "wiggle" : ""}`}
          src={score4Img}
        />
      </div>
      <div
        className="bottomPage"
        style={{
          display: "flex",
          flexDirection: "row",

          justifyContent: "space-between",
        }}
      >
        <figure className={index == 1 ? "hidden" : ""}>
          <img
            className="toPreviousPage"
            src={previousPageImg}
            alt="이전질문"
            title="이전질문"
          />
          <figcaption>이전질문</figcaption>
        </figure>
        <figure>
          <img
            className="toNextPage"
            src={nextPageImg}
            alt={index == 8 ? "결과보기" : "다음질문"}
            title={index == 8 ? "결과보기" : "다음질문"}
          />
          <figcaption>{index == 8 ? "결과보기" : "다음질문"}</figcaption>
        </figure>
      </div>
    </>
  );
}

function randInt(): number {
  return Math.floor(Math.random() * images.length);
}

export default TestComponent;
