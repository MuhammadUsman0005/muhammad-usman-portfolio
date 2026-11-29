import { copy } from "./profile";
export interface ContactValues {
  name: string;
  email: string;
  message: string;
}
export function validateContact(
  values: ContactValues,
): Partial<Record<keyof ContactValues, string>> {
  const errors: Partial<Record<keyof ContactValues, string>> = {};
  if (!values.name.trim()) errors.name = copy.contact.errors.name;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
    errors.email = copy.contact.errors.email;
  if (values.message.trim().length < 10) errors.message = copy.contact.errors.message;
  return errors;
}
