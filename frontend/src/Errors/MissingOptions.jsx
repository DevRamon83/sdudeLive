import { TextInput, RadioInput, useRamonForm } from "ramon-form-sdude";
import { missingOptions } from "../errorObjects";

export default function MissingOptions({ reset }) {
  const array = missingOptions;
  const config = { configArray: array };
  const { fields, groups } = useRamonForm(config);

  return (
    <>
      <TextInput dataField={fields.username} />
      <RadioInput dataField={groups.hobbies} />
      <button onClick={reset}>Reset</button>
    </>
  );
}
