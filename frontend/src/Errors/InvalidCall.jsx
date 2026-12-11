import {
  TextInput,
  EmailInput,
  PasswordInput,
  useRamonForm,
} from "ramon-form-sdude";
import { invalidCall } from "../errorObjects";

export default function InvalidCall({ reset }) {
  const array = invalidCall;
  const config = { configArray: array };
  const { fields } = useRamonForm(config);

  return (
    <>
      <TextInput dataField={fields.user} />
      <EmailInput dataField={fields.email} />
      <PasswordInput dataField={fields.password} />
      <button onClick={reset}>Reset</button>
    </>
  );
}
