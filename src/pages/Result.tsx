import "../styles/Result.css";
import result813Img from "../assets/images/result-813.png";
import result1422Img from "../assets/images/result-1422.png";
import result2332Img from "../assets/images/result-2332.png";
import { useSelectionStore } from "../store/selections";
import { useNavigate } from "react-router-dom";

function Result() {
  const resultDescription: Record<number, string[]> = {
    813: [
      "8~13점",
      "균형 유지형",
      result813Img,
      "지금 디지털 자극과 마음의 평온 사이에서 중심을 꽤 잘 잡은 상태에요. 지금은 거창한 변화를 주기보다 좋은 리듬을 이어 가는 게 핵심이니, 자기 전 30분만 화면을 내려놓는 것 같은 작은 습관을 지켜보세요.\n아타락시아란? 고대 그리스 철학자 에피쿠로스가 강조한 개념으로, 마음이 흔들리지 않고 고요하며 두려움이 없는 평온한 상태를 뜻해요. 여기서 아타락시아가 유지된다는 건 릴스나 알림 같은 순간적인 도파민 자극에 끌려갔다가도 금방 제자리로 돌아올 수 있는 회복력이 살아있다는 뜻이고, 뇌의 수용체와 신경전달물질이 과도한 자극에 무뎌지지 않아 일상 속 소소한 즐거움도 충분히 느낄 수 있다는 말이에요.",
    ],
    1422: [
      "14~22점",
      "중독 주의형",
      result1422Img,
      "저울이 디지털 쪽으로 살짝 기울기 시작한 단계예요. 의지가 약해서라기보다 짧은 영상의 보상과 갑작스러운 차단이 겹치면서 뇌에 반동과 피로가 쌀이고 있는 게 핵심이에요. 앱을 무작정 지워버려 며칠 쉬 웹이나 친구 폰으로 더 세게 찾기보다, 불필요한 알림을 끄고 타이머를 걸거나 산책, 음악, 스트레칭처럼 다른 감각을 쓰는 활동으로 전환해 보세요.\n아타락시아를 지킨다는 건? 자극을 0으로 만드는 금욕이 아니라, 과열된 보상 회로를 식히면서 다시 스스로 멈출 수 있는 기준선을 되찾아 마음의 요동을 줄여가는 과정이에요.",
    ],
    2332: [
      "23~32점",
      "과의존, 도움 필요형",
      result2332Img,
      "저울이 한쪽으로 크게 기울어 혼자 힘으로 버티기 버거운 상태예요. 멈추려 할수록 더 생각나고 수면, 학업, 기분까지 함께 흔들릴 수 있다는 걸 인정하는 게 먼저에요, 혼자 자책하며 참기보다 청소년 상담전화 1338이나 학교 상담실(Wee클래스)처럼 안전하게 이야기 나눌 수 있는 곳과 연결해 생활 리듬을 다시 세워보세요.\n왜 도움이 필요할까? 에피쿠로스가 말한 아타락시아가 흔들렸다는 건 일시적인 기분 나쁨을 넘어 항상성 회복이 늦어져 평온한 기준점이 무너졌다는 신호에요. 무리한 디톡스 챌린지 대신 작은 수면, 식사 시간 고정부터 주변의 도움을 받아 함께 조절해야 해요.",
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
  } else if (total <= 22) {
    code = 1422;
  } else {
    code = 2332;
  }

  return (
    <div className="screen">
      <div className="title">
        <h1 className="resultH1">{resultDescription[code][0]}</h1>
        <h4 className="resultH4">{resultDescription[code][1]}</h4>
      </div>
      <div className="img">
        <img className="resultImg" src={resultDescription[code][2]} />
      </div>
      <div className="description">
        <h6 className="resultH6">{resultDescription[code][3]}</h6>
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
