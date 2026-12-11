import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";
import { StarterKit } from "ramon-form-sdude/starter";
import Stress from "./Stress";
import Dx from "./Dx";
const tabs = { doc: "documentation", stress: "stress test", dx: "dx" };

function App() {
  const [currentTab, setCurrentTab] = useState("doc");

  return (
    <>
      <div className="menu">
        {Object.keys(tabs).map((tab) => (
          <button
            className={tab === currentTab ? "active" : ""}
            onClick={() => setCurrentTab(tab)}
            key={tab}
          >
            {tabs[tab]}
          </button>
        ))}
      </div>
      <main>
        {currentTab === "doc" && <StarterKit />}
        {currentTab === "stress" && <Stress />}
        {currentTab === "dx" && <Dx />}
      </main>
    </>
  );
}

export default App;
