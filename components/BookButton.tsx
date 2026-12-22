"use client";

import { CALL_URL, openBooking } from "@/components/Booking";
import { PrimaryButton } from "@/components/Buttons";

/** Opens the project screen, optionally with a package already chosen. */
export default function BookButton({ text, type }: { text: string; type?: string }) {
  return <PrimaryButton href={CALL_URL} onClick={(e) => openBooking(e, type)} text={text} />;
}
