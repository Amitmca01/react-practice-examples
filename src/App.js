import logo from "./logo.svg";
import "./index.css";
import Stopwatch from "./Component/Stopwatch";
import About from "./Component/About";
import Card from "./Component/Card";
import Clock from "./Component/Clock";
import IncDec from "./Component/IncDec";
import CheckState from "./Component/CheckState";
import Collage from "./Component/Collage";
import { SubjectContext } from "./Component/ContextData";
import { useState } from "react";

function App() {
  // CODE START - for useContext-API
  const [subject, setSubject] = useState("");
  // CODE END - for useContext-API

  return (
    <div className="container">
      <Stopwatch />
      <About name="Amit kr" hobby="& Watch Documentry" />
      <Card />
      <Clock />
      <IncDec />
      <CheckState />
      <br />
      <br />
      <br />

      {/* CODE START - for useContext-API */}
      <div style={{ backgroundColor: "yellow", padding: 10 }}>
        <SubjectContext.Provider value={subject}>
          <h1>
            <span style={{ fontSize: 12, color: "red" }}>
              (App.jsx file hai) -{" "}
            </span>{" "}
            <select
              style={{ padding: 5, width: 150 }}
              onChange={(event) => setSubject(event.target.value)}
            >
              <option value="">Select Subject</option>
              <option value="Math">Math</option>
              <option value="History">History</option>
              <option value="English">English</option>
              <option value="Physics">Physics</option>
              <option value="Chemistry">Chemistry</option>
            </select>
            <br />
            <br />
            Context API
          </h1>
          <Collage />
        </SubjectContext.Provider>
      </div>
      {/* CODE END - for useContext-API */}
    </div>
  );
}

export default App;
