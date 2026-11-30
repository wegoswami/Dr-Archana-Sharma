export interface AppointmentFormInput {
  fullName: string;
  phone: string;
  email: string;
  branch: string;
  treatment: string;
  preferredDate: string;
  preferredTime: string;
  message: string;
  consentGiven: boolean;
  website?: string; // honeypot
}

export interface ValidationErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  branch?: string;
  treatment?: string;
  preferredDate?: string;
  preferredTime?: string;
  consentGiven?: string;
}

export function isValidPhoneNumber(phone: string): boolean {
  const cleaned = phone.replace(/[\s\-().]/g, '');
  return /^(\+?\d{10,15})$/.test(cleaned);
}

export function isValidOptionalEmail(email: string): boolean {
  if (!email.trim()) return true;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function validateAppointmentInput(input: AppointmentFormInput): ValidationErrors {
  const errors: ValidationErrors = {};

  if (!input.fullName.trim() || input.fullName.trim().length < 2) {
    errors.fullName = 'Please enter the patient full name (at least 2 characters).';
  }

  if (!input.phone.trim()) {
    errors.phone = 'Phone number is required so the clinic can reach you.';
  } else if (!isValidPhoneNumber(input.phone)) {
    errors.phone = 'Please enter a valid 10-to-15 digit phone number.';
  }

  if (input.email.trim() && !isValidOptionalEmail(input.email)) {
    errors.email = 'Please enter a valid email address or leave this field blank.';
  }

  if (!input.branch.trim()) {
    errors.branch = 'Please choose your preferred clinic branch.';
  }

  if (!input.treatment.trim()) {
    errors.treatment = 'Please select a treatment or general consultation enquiry.';
  }

  if (!input.preferredDate) {
    errors.preferredDate = 'Please select a preferred appointment date.';
  } else if (input.preferredDate < getTodayIsoDate()) {
    errors.preferredDate = 'Preferred appointment date cannot be in the past.';
  }

  if (!input.preferredTime.trim()) {
    errors.preferredTime = 'Please choose a preferred time window.';
  }

  if (!input.consentGiven) {
    errors.consentGiven =
      'Please confirm consent to submit your enquiry for clinic scheduling.';
  }

  return errors;
}

export interface ContactFormInput {
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
  consentGiven: boolean;
  website?: string; // honeypot
}

export interface ContactValidationErrors {
  name?: string;
  phone?: string;
  email?: string;
  message?: string;
  consentGiven?: string;
}

export function validateContactInput(input: ContactFormInput): ContactValidationErrors {
  const errors: ContactValidationErrors = {};

  if (!input.name.trim() || input.name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }

  if (!input.phone.trim()) {
    errors.phone = 'Please provide a contact phone number.';
  } else if (!isValidPhoneNumber(input.phone)) {
    errors.phone = 'Please enter a valid phone number.';
  }

  if (input.email.trim() && !isValidOptionalEmail(input.email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!input.message.trim() || input.message.trim().length < 10) {
    errors.message = 'Please enter your enquiry message (at least 10 characters).';
  }

  if (!input.consentGiven) {
    errors.consentGiven = 'Please confirm consent before submitting your enquiry.';
  }

  return errors;
}
