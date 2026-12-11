import NestedIdCollision from "./Errors/NestedIdCollision";
import InvalidCall from "./Errors/InvalidCall";
import InvalidType from "./Errors/InvalidType";
import MissingId from "./Errors/MissingId";
import MissingType from "./Errors/MissingType";
import IdCollision from "./Errors/IdCollision";
import MultipleNested from "./Errors/MultipleNested";
import InternalCollision from "./Errors/InternalCollision";
import MissingOptions from "./Errors/MissingOptions";
import MissingIds from "./Errors/MissingIds";
import Misalignment from "./Errors/Misalignment";

export default function ErrorSwitch({ caller, reset }) {
  return (
    <div className="pseudoForm">
      {caller === "missingType" && <MissingType reset={reset} />}
      {caller === "missingId" && <MissingId reset={reset} />}
      {caller === "invalidCall" && <InvalidCall reset={reset} />}
      {caller === "invalidType" && <InvalidType reset={reset} />}
      {caller === "idCollision" && <IdCollision reset={reset} />}
      {caller === "nestedIdCollision" && <NestedIdCollision reset={reset} />}
      {caller === "multipleNested" && <MultipleNested reset={reset} />}
      {caller === "internalCollision" && <InternalCollision reset={reset} />}
      {caller === "missingOptions" && <MissingOptions reset={reset} />}
      {caller === "missingIds" && <MissingIds reset={reset} />}
      {caller === "misalignment" && <Misalignment reset={reset} />}
    </div>
  );
}
