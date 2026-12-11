import {
  TextInput,
  EmailInput,
  PasswordInput,
  useRamonForm,
} from "ramon-form-sdude";
import { invalidType } from "../errorObjects";

export default function InvalidType({ reset }) {
  const array = invalidType;
  const config = { configArray: array };
  const { fields } = useRamonForm(config);

  return (
    <>
      <TextInput dataField={fields.username} />
      <EmailInput dataField={fields.email} />
      <PasswordInput dataField={fields.password} />
      <button onClick={reset}>Reset</button>
    </>
  );
}
