// Used with @Transform() in DTOs. They run before the validation decorators.
// Values of a wrong type are returned unchanged, so that validation can reject them.

export function trimText({ value }) {
  if (typeof value === 'string') {
    return value.trim();
  }
  return value;
}

export function trimAndLowercase({ value }) {
  if (typeof value === 'string') {
    return value.trim().toLowerCase();
  }
  return value;
}

// ?tagIds=a arrives as a string, ?tagIds=a&tagIds=b arrives as an array
export function toArray({ value }) {
  if (value === '') {
    return undefined;
  }
  if (typeof value === 'string') {
    return [value];
  }
  return value;
}
