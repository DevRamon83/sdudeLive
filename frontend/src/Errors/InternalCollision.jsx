import { TextInput, SelectInput, useRamonForm } from "ramon-form-sdude";
import { internalCollision } from "../errorObjects";

export default function InternalCollision({ reset }) {
  const array = internalCollision;
  const config = { configArray: array };
  const { fields, selects } = useRamonForm(config);

  return (
    <>
      <TextInput dataField={fields.username} />
      <SelectInput dataField={selects.userType} />
      <button onClick={reset}>Reset</button>
    </>
  );
}
