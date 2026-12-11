import {
  TextInput,
  EmailInput,
  RadioInput,
  useRamonForm,
} from "ramon-form-sdude";
import { nestedIdCollision } from "../errorObjects";

export default function NestedIdCollision({ reset }) {
  const array = nestedIdCollision;
  const config = { configArray: array };
  const { fields, groups } = useRamonForm(config);

  return (
    <>
      <TextInput dataField={fields.username} />
      <EmailInput dataField={fields.email} />
      <RadioInput dataField={groups.hobbies} />
      <button onClick={reset}>Reset</button>
    </>
  );
}
