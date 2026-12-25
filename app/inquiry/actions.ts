"use server";

import { crmPost, SUBMIT_TIMEOUT_MS } from "../../utils/crm";

export type InquiryRequest = {
  turnstileToken: string;
  name: string;
  phone: string;
  email: string;
  vehicle: string;
  services: string[];
  message: string;
};

/** Sends a question to the CRM's Inbox. */
export async function submitInquiry(q: InquiryRequest) {
  return crmPost<{ ok: true }>("/inquiries", q, SUBMIT_TIMEOUT_MS);
}
