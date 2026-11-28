/**
 * One phone rule for every form: digits, spaces, "+" (leading) and "-" only, with 10–15 digits.
 * `PHONE_PATTERN` is valid as an HTML `pattern` attribute (browsers compile it with the `v` flag, hence the
 * escaped "-") and as a JavaScript RegExp.
 */
export const PHONE_PATTERN = String.raw`\+?[\s\-]*(?:\d[\s\-]*){10,15}`;

const PHONE_RE = new RegExp(`^(?:${PHONE_PATTERN})$`);

export const PHONE_HINT = "digits, spaces, + or - only, 10–15 digits";

export const isValidPhone = (value: string) => PHONE_RE.test(value.trim());
