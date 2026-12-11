import { TextInput, RadioInput, useRamonForm } from "ramon-form-sdude";
import { missingIds } from "../errorObjects";

export default function MissingIds({ reset }) {
  const array = missingIds;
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
