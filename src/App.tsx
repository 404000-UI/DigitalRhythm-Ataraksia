import "./index.css";
import indexImg from "./assets/images/index.png";
import indexBtn from "./assets/images/index-btn.png";
import { useNavigate } from "react-router-dom";

function App() {
  const navigate = useNavigate();

  return (
    <div className="screen">
      <h2>도파민 네이션 X 아타락시아</h2>
      <h3>나의 디지털 균형 자가점검</h3>
      <h5>나는 도파민에 휘둘리고 있을까, 마음의 평온을 찾고 있을까?</h5>
      <img className="indexImg" src={indexImg} />
      <img
        className="indexBtn wiggle"
        src={indexBtn}
        onClick={() => navigate("/test")}
      />
    </div>
  );
}

export default App;
