export const missingTypeText =
  "Notice that no labels are rendered here because, as shown in the configuration array below, they were omitted. Since label is an optional property, this doesn't trigger any error—whereas a missing type is a blocking validation error.";

export const missingIdText =
  "This is one of the few edge cases where the error output has to be generic: since the input lacks an id or name, the library cannot identify which specific field triggered it.";

export const invalidCallText =
  "This is the classic case where you reference the wrong ID in your JSX. Here, no required property is missing from the configuration, but the component is trying to access fields.user instead of fields.username.";

export const invalidTypeText =
  "What happens if you pass a number instead of a string for the placeholder? Find out for yourself—and keep in mind, this applies to every property.";

export const idCollisionText =
  "If you accidentally cause an ID collision, here's how the library reacts.";

export const nestedIdCollisionText =
  "Here is what happens instead if an ID collision occurs at a deeper (nested) level.";

export const multipleNestedText =
  "Cross-group nested ID collisions are caught too—even when duplicate IDs live inside separate options.ids arrays.";

export const internalCollisionText =
  "Internal option collisions are caught too—even when duplicate values appear inside the same select options array.";

export const missingOptionsText =
  "Here is what happens if you completely forget to include the options object in the configuration of an input that requires it.";

export const missingIdsText =
  "Forget the ids array inside a group's options object? The parser flags the missing key immediately instead of failing silently.";

export const misalignmentText =
  "Mismatched lengths between ids and labels inside options are caught right away—so every option stays properly paired.";
