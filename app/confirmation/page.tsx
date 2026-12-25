import { crmCatalog, crmPost, readRefParam, type BookingSummary } from "../../utils/crm";
import ConfirmationView from "./ConfirmationView";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Booking Confirmation",
  description: "Thank you for scheduling your auto detail with Dirt-Less Detailing.",
  alternates: { canonical: "https://www.dirtlessdetailing.com/confirmation" },
  robots: {
    index: false,
    follow: false
  }
};

/** Stripe sends customers here after the deposit (?session_id=), recording it and showing what was booked. */
export default async function ConfirmationPage({ searchParams }: { searchParams: Promise<{ session_id?: string | string[]; booking?: string | string[] }> }) {
  const params = await searchParams;
  const sessionId = readRefParam(params.session_id);
  const ref = readRefParam(params.booking);
  const [summary, catalog] = await Promise.all([
    sessionId || ref ? crmPost<BookingSummary>("/bookings/confirm", sessionId ? { sessionId } : { ref }) : null,
    crmCatalog()
  ]);
  return <ConfirmationView booking={summary?.ok ? summary.data : null} refundDays={catalog?.settings.depositRefundDays ?? null} />;
}
