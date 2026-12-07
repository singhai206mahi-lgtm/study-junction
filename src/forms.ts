// Ports of the Django ModelForms in core/forms.py: same fields, labels, widgets,
// validation rules and error messages.
import { html, type SafeHtml } from "./html.js";

type FieldDef = {
  name: string;
  label: string;
  required: boolean;
  maxLength?: number;
  type: "text" | "email" | "textarea";
  attrs?: Record<string, string>;
};

export type FormState = {
  values: Record<string, string>;
  errors: Record<string, string[]>;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const admissionFields: FieldDef[] = [
  { name: "student_name", label: "Student name", required: true, maxLength: 120, type: "text", attrs: { placeholder: "Student full name" } },
  { name: "parent_name", label: "Parent name", required: true, maxLength: 120, type: "text", attrs: { placeholder: "Parent / guardian name" } },
  { name: "mobile", label: "Mobile", required: true, maxLength: 15, type: "text", attrs: { placeholder: "10-digit mobile number", inputmode: "numeric" } },
  { name: "email", label: "Email", required: false, maxLength: 254, type: "email", attrs: { placeholder: "Email address (optional)" } },
  { name: "student_class", label: "Student class", required: true, maxLength: 40, type: "text" },
  { name: "stream", label: "Stream", required: false, maxLength: 40, type: "text" },
  { name: "interested_subject", label: "Interested subject", required: false, maxLength: 120, type: "text" },
  { name: "message", label: "Message", required: false, type: "textarea", attrs: { rows: "4", placeholder: "Tell us what you would like to know" } },
];

export const contactFields: FieldDef[] = [
  { name: "name", label: "Name", required: true, maxLength: 120, type: "text" },
  { name: "email", label: "Email", required: true, maxLength: 254, type: "email" },
  { name: "mobile", label: "Mobile", required: false, maxLength: 15, type: "text" },
  { name: "subject", label: "Subject", required: false, maxLength: 160, type: "text" },
  { name: "message", label: "Message", required: true, type: "textarea", attrs: { rows: "5", placeholder: "Write your message..." } },
];

function validateFields(fields: FieldDef[], data: FormData): FormState {
  const values: Record<string, string> = {};
  const errors: Record<string, string[]> = {};
  for (const f of fields) {
    const raw = data.get(f.name);
    const value = typeof raw === "string" ? raw.trim() : "";
    values[f.name] = value;
    if (!value) {
      if (f.required) errors[f.name] = ["This field is required."];
      continue;
    }
    if (f.maxLength && value.length > f.maxLength) {
      errors[f.name] = [`Ensure this value has at most ${f.maxLength} characters (it has ${value.length}).`];
    } else if (f.type === "email" && !EMAIL_RE.test(value)) {
      errors[f.name] = ["Enter a valid email address."];
    }
  }
  return { values, errors };
}

export function validateAdmission(data: FormData): FormState {
  const state = validateFields(admissionFields, data);
  if (!state.errors.mobile) {
    const mobile = state.values.mobile.replace(/ /g, "").replace(/-/g, "");
    const digits = mobile.startsWith("+") ? mobile.slice(1) : mobile;
    if (!/^\d+$/.test(digits) || digits.length < 10 || digits.length > 13) {
      state.errors.mobile = ["Enter a valid mobile number (10–13 digits, country code allowed)."];
    } else {
      state.values.mobile = mobile;
    }
  }
  return state;
}

export function validateContact(data: FormData): FormState {
  const state = validateFields(contactFields, data);
  const value = state.values.mobile;
  if (!state.errors.mobile && value && !/^\d+$/.test(value.replace(/[+\- ]/g, ""))) {
    state.errors.mobile = ["Enter a valid phone number."];
  }
  return state;
}

export const emptyForm = (): FormState => ({ values: {}, errors: {} });
export const isValid = (s: FormState) => Object.keys(s.errors).length === 0;

function widget(f: FieldDef, value: string): SafeHtml {
  const id = `id_${f.name}`;
  const attrs = f.attrs ?? {};
  const extra = Object.entries(attrs)
    .map(([k, v]) => html` ${k}="${v}"`);
  if (f.type === "textarea") {
    return html`<textarea name="${f.name}" cols="40"${extra}${f.required ? html` required` : ""} id="${id}">${"\n"}${value}</textarea>`;
  }
  return html`<input type="${f.type}" name="${f.name}"${value ? html` value="${value}"` : ""}${extra}${f.maxLength ? html` maxlength="${f.maxLength}"` : ""}${f.required ? html` required` : ""} id="${id}">`;
}

export function renderFields(fields: FieldDef[], state: FormState): SafeHtml {
  return html`${fields.map((f) => {
    const errs = state.errors[f.name];
    return html`<div class="field ${f.name === "message" ? "full" : ""}"><label for="id_${f.name}">${f.label}${f.required ? " *" : ""}</label>${widget(f, state.values[f.name] ?? "")}${errs ? html`<ul class="errorlist">${errs.map((e) => html`<li>${e}</li>`)}</ul>` : ""}</div>`;
  })}`;
}
