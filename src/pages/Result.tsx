import "../styles/Result.css";
import { useSelectionStore } from "../store/selections";
import { useNavigate } from "react-router-dom";

import result813Img from "../assets/images/result-813.png";
import result8131Img from "../assets/images/result-813-1.png";
import result1420Img from "../assets/images/result-1420.png";
import result14201Img from "../assets/images/result-1420-1.png";
import result2127Img from "../assets/images/result-2127.png";
import result21271Img from "../assets/images/result-2127-1.png";
import result2832Img from "../assets/images/result-2832.png";
import result28321Img from "../assets/images/result-2832-1.png";

import resultDescriptionImg from "../assets/images/result-description.jpg";
import resultWhatToDoImg from "../assets/images/result-whattodo.jpg";

function Result() {
  const resultDescription: Record<number, string[]> = {
    813: [
      "8~13점",
      "균형 유지형",
      result813Img,
      "디지털 자극에 휩쓸리지 않고 스스로 멈추는 힘과 아타락시아(평온)을 잘 유지하는 상태예요.",
      result8131Img,
      "자기 전 30분 정도 폰 내려놓기를 권장해요.",
      "화면 없이 10분 음악 감상을 권해요.",
    ],
    1420: [
      "14~20점",
      "주의·조절 필요형",
      result1420Img,
      "저울이 디지털 쪽으로 살짝 기울기 시작한 단계예요. 반동과 피로를 줄이며 기준선을 되찾아 보세요.",
      result14201Img,
      "흑백 모드로 전환하기를 권장해요.",
      "15분 타이머와 알림 끄기를 권장해요.",
    ],
    2127: [
      "21~27점",
      "과의존 경보형",
      result2127Img,
      "저울이 크게 기울어 아타락시아가 흔들리는 경고 상태예요. 환경을 바꿔 쉴 틈을 만들어 보세요.",
      result21271Img,
      "공부 중 폰을 다른 방에 두기를 권장해요.",
      "할 일 뒤 영상 보상을 권장해요.",
    ],
    2832: [
      "28~32점",
      "고위험·집중 개입형",
      result2832Img,
      "평온의 기준점이 무너진 고위험 상태에요. 혼자 버티지 말고 주변의 도움을 받아보세요.",
      result28321Img,
      "1338이나 Wee클래스 상담을 권장해요.",
      "밤 10시 이후 폰 격리를 권장해요.",
    ],
  };

  const navigate = useNavigate();

  const selections = useSelectionStore((s) => s.selections);
  const total = Object.values(selections).reduce((sum, v) => sum + v, 0);
  let code: number = 0;

  if (total < 8) {
    navigate("/");
  }

  if (total <= 13) {
    code = 813;
  } else if (total <= 20) {
    code = 1420;
  } else if (total <= 27) {
    code = 2127;
  } else {
    code = 2832;
  }

  return (
    <div className="screen">
      <div className="title">
        <h1 className="resultH1">{resultDescription[code][0]}</h1>
        <h4 className="resultH4">
          <span className="highlight">{resultDescription[code][1]}</span>
        </h4>
        <img className="resultImg" src={resultDescription[code][2]} />
      </div>
      <div className="description">
        <img className="descriptionImg" src={resultDescriptionImg} />
        <h5 className="resultH5">{resultDescription[code][3]}</h5>
      </div>
      <div className="epicurusDiv">
        <img className="epicurus" src={resultDescription[code][4]} />
      </div>
      <div className="whattodo">
        <img className="whattodoImg" src={resultWhatToDoImg} />
        <ul className="resultUl">
          <li className="resultLi">{resultDescription[code][3]}</li>
          <li className="resultLi">{resultDescription[code][3]}</li>
        </ul>
        <span
          className="resultSpan"
          onClick={() => {
            window.location.href = "/";
          }}
        >
          {"처음으로 →"}
        </span>
      </div>
    </div>
  );
}

export default Result;
