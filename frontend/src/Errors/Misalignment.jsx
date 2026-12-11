import { TextInput, RadioInput, useRamonForm } from "ramon-form-sdude";
import { misalignment } from "../errorObjects";

export default function Misalignment({ reset }) {
  const array = misalignment;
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
