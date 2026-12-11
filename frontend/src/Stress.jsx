import { useState } from "react";
import StressMe from "./StressMe";

export default function Stress() {
  const [inputCount, setInputCount] = useState(100);
  const [run, setRun] = useState(false);
  return (
    <>
      {run ? (
        <StressMe howManyInput={inputCount} setRun={setRun} />
      ) : (
        <div className="control">
          <p className="controlText">
            Ramon Form SDUDE handles thousands of controlled inputs with zero
            lag.
            <br />
            Don't believe it? Try it yourself (
            <u>open your browser console to check the live Profiler timings</u>
            ).
            <br />
            <b>
              Careful: typing <span className="dog">dog</span> anywhere triggers
              a friendly bark.
            </b>
          </p>
          <label htmlFor="points">
            Input to render: <strong>{inputCount}</strong>
          </label>
          <input
            id="range-inputs"
            type="range"
            min="100"
            max="5000"
            step="100"
            value={inputCount}
            onChange={(e) => setInputCount(Number(e.target.value))}
          />
          <div className="stressBtnContainer">
            <a
              href="https://github.com/DevRamon83/sdudeLive/blob/main/frontend/src/StressMe.jsx"
              target="_blank"
              rel="noopener noreferrer"
              className="stressBtn"
            >
              view component source
            </a>
            <button className="stressBtn" onClick={() => setRun(!run)}>
              {run ? "stop" : "run"}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
