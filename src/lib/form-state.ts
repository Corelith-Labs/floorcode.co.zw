/**
 * Kept out of `app/actions.ts` deliberately: a "use server" module may only
 * export async functions, so the state shape and its initial value live here.
 */
export type FormState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Record<string, string>;
};

export const initialFormState: FormState = { status: "idle" };
