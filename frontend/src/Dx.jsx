import { useState } from "react";
import ErrorSwitch from "./ErrorSwitch";
import { callers } from "./errorCallers";

export default function Dx() {
  const [caller, setCaller] = useState(null);
  const [run, setRun] = useState(false);
  const handler = (caller) => {
    setCaller(caller);
  };

  const reset = () => {
    setRun(false);
    setCaller(null);
  };

  const btnClass = (btn) => {
    if (btn === caller) return "active";
    return "errorBtn";
  };

  const errorCases = Object.keys(callers);

  return (
    <>
      {run ? (
        <ErrorSwitch caller={caller} reset={reset} />
      ) : (
        <div>
          <div className="errorsSelect">
            <h2>Chose an error</h2>
            {errorCases.map((error) => (
              <button
                className={btnClass(error)}
                onClick={() => handler(error)}
                key={error}
              >
                {callers[error].btn}
              </button>
            ))}
          </div>
          {caller && (
            <div>
              <div>{callers[caller].text}</div>
              <pre>
                <code>{JSON.stringify(callers[caller].array, null, 2)}</code>
              </pre>
              <button onClick={() => setRun(true)}>Test configuration</button>
            </div>
          )}
        </div>
      )}
    </>
  );
}
