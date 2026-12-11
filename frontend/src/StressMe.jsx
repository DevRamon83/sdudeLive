import { useState, Profiler, useRef, useEffect } from "react";
import { TextInput, useRamonForm } from "ramon-form-sdude";

export default function StressMe({ howManyInput, setRun }) {
  const formRef = useRef();

  const userValidator = (value) => {
    if (value.toLowerCase() === "dog") {
      return "woof";
    }
  };

  const [data, setData] = useState({
    configArray: [],
    isAsync: true,
  });

  const onRenderCallback = (id, phase, actualDuration) => {
    console.log(
      `Componente: ${id} | Fase: ${phase} | Durata effettiva: ${actualDuration.toFixed(2)}ms`,
    );
  };

  const animal = {
    id: "animal",
    type: "text",
    placeholder: "animal ",
    label: "enter your animal",
    onChange: userValidator,
    onBlur: false,
    onKeyDown: false,
    onFocus: false,
  };

  useEffect(() => {
    if (data.configArray.length > 0) return;
    const myArray = [];
    for (let i = 0; i < howManyInput; i++) {
      const newObj = { ...animal };
      newObj.id = animal.id + i;
      newObj.placeholder = animal.placeholder + i;
      newObj.label = `${animal.label} ${i}`;
      myArray.push(newObj);
    }

    setData({
      configArray: myArray,
      isAsync: true,
      i18n: false,
    });
  }, []);

  const { fields } = useRamonForm(data, true);

  const handler = () => {
    setRun(false);
  };

  const keys = fields ? Object.keys(fields) : [];

  let msg = "no dog here";

  for (const key of keys) {
    if (fields[key].returns.onChange === "woof") {
      msg = `animal ${key.replace("animal", "")} says woof woof`;
    }
  }

  return (
    <div className="stressTestContainer">
      <Profiler id="FormRamon" onRender={onRenderCallback}>
        {fields && (
          <form ref={formRef} onSubmit={handler} className="stressForm">
            {Object.keys(fields).map((field) => (
              <div key={field} className="stressInputContainer">
                <TextInput dataField={fields[field]} isAsync={true} />
              </div>
            ))}
            <div className="stressMsg">
              <p>{msg}</p>
              <button>Reset</button>
            </div>
          </form>
        )}
      </Profiler>
    </div>
  );
}
