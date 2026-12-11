import {
  TextInput,
  EmailInput,
  NumberInput,
  useRamonForm,
} from "ramon-form-sdude";
import { idCollision } from "../errorObjects";

export default function IdCollision({ reset }) {
  const array = idCollision;
  const config = { configArray: array };
  const { fields } = useRamonForm(config);
  console.log(fields);

  return (
    <>
      <TextInput dataField={fields.username} />
      <EmailInput dataField={fields.email} />
      <NumberInput dataField={fields.username} />
      <button onClick={reset}>Reset</button>
    </>
  );
}
