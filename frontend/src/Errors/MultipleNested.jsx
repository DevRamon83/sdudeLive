import {
  TextInput,
  RadioInput,
  CheckboxInput,
  useRamonForm,
} from "ramon-form-sdude";
import { multipleNested } from "../errorObjects";

export default function MultipleNested({ reset }) {
  const array = multipleNested;
  const config = { configArray: array };
  const { fields, groups } = useRamonForm(config);

  return (
    <>
      <TextInput dataField={fields.username} />
      <CheckboxInput dataField={groups.sports} />
      <RadioInput dataField={groups.hobbies} />
      <button onClick={reset}>Reset</button>
    </>
  );
}
