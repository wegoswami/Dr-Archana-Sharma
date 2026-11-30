import { AppointmentFormInput, ContactFormInput } from '../utils/validation';

export interface BackendStatusResponse {
  configured: boolean;
  firestoreConfigured: boolean;
  firebaseAuthConfigured: boolean;
  adminAllowlistConfigured: boolean;
  whatsappConfigured: boolean;
  missingItems: string[];
  message?: string;
}

export interface SubmissionApiResponse {
  ok: boolean;
  code: string;
  message: string;
  enquiryId?: string;
  errors?: Record<string, string>;
  missingItems?: string[];
}

export async function fetchBackendStatus(): Promise<BackendStatusResponse> {
  const res = await fetch('/api/backend-status');
  if (!res.ok) {
    throw new Error('Unable to verify backend configuration status.');
  }
  return res.json() as Promise<BackendStatusResponse>;
}

export async function fetchAdminStatus(): Promise<BackendStatusResponse> {
  const res = await fetch('/api/admin/status');
  if (!res.ok) {
    throw new Error('Unable to inspect admin configuration status.');
  }
  return res.json() as Promise<BackendStatusResponse>;
}

export async function submitAppointmentEnquiry(
  payload: AppointmentFormInput,
): Promise<SubmissionApiResponse> {
  const res = await fetch('/api/appointments', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = (await res.json()) as SubmissionApiResponse;
  return data;
}

export async function submitContactEnquiry(
  payload: ContactFormInput,
): Promise<SubmissionApiResponse> {
  const res = await fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = (await res.json()) as SubmissionApiResponse;
  return data;
}
