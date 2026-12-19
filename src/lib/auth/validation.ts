export function isValidEmail(value: string): boolean {
  const v = value.trim();
  return v.length <= 254 && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v);
}

/** 10–72 characters (72 is the most the password hasher reads), with a letter and a number or symbol. */
export function isStrongPassword(pw: string, email = ""): boolean {
  if (pw.length < 10 || pw.length > 72) return false;
  if (email && pw.toLowerCase() === email.trim().toLowerCase()) return false;
  return /[A-Za-z\u0900-\u097F]/.test(pw) && /[0-9\W_]/.test(pw);
}

export function cleanDisplayName(value: string): string {
  // collapse whitespace, strip control characters, cap at 40
  return value.replace(/[\u0000-\u001F\u007F]/g, "").replace(/\s+/g, " ").trim().slice(0, 40);
}
