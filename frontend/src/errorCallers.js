import {
  invalidCall,
  invalidType,
  missingId,
  missingType,
  nestedIdCollision,
  idCollision,
  multipleNested,
  internalCollision,
  missingOptions,
  missingIds,
  misalignment,
} from "./errorObjects";

import {
  idCollisionText,
  internalCollisionText,
  invalidCallText,
  invalidTypeText,
  misalignmentText,
  missingIdsText,
  missingIdText,
  missingOptionsText,
  missingTypeText,
  multipleNestedText,
  nestedIdCollisionText,
} from "./texts";

export const callers = {
  missingType: {
    array: missingType,
    text: missingTypeText,
    btn: "Missing type",
  },
  missingId: { array: missingId, text: missingIdText, btn: "Missing id" },
  invalidCall: {
    array: invalidCall,
    text: invalidCallText,
    btn: "Invalid call",
  },
  invalidType: {
    array: invalidType,
    text: invalidTypeText,
    btn: "Wrong Property Type",
  },
  idCollision: {
    array: idCollision,
    text: idCollisionText,
    btn: "Id collision",
  },
  nestedIdCollision: {
    array: nestedIdCollision,
    text: nestedIdCollisionText,
    btn: "nested id collision",
  },
  multipleNested: {
    array: multipleNested,
    text: multipleNestedText,
    btn: "multiple nested id collision",
  },
  internalCollision: {
    array: internalCollision,
    text: internalCollisionText,
    btn: "Internal collision",
  },
  missingOptions: {
    array: missingOptions,
    text: missingOptionsText,
    btn: "Missing options",
  },
  missingIds: { array: missingIds, text: missingIdsText, btn: "Missing ids" },
  misalignment: {
    array: misalignment,
    text: misalignmentText,
    btn: "Misalignment",
  },
};
