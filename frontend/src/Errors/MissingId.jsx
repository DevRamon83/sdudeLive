import {
  TextInput,
  EmailInput,
  PasswordInput,
  useRamonForm,
} from "ramon-form-sdude";
import { missingId } from "../errorObjects";

export default function MissingId({ reset }) {
  console.log("ciao");
  const array = missingId;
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
