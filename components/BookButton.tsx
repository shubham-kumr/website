"use client";

import { CALL_URL, openBooking } from "@/components/Booking";
import { PrimaryButton, type Look } from "@/components/Buttons";

/** Opens the project screen, optionally with a package already chosen. */
export default function BookButton({ text, type, size }: { text: string; type?: string; size?: Look["size"] }) {
  return <PrimaryButton href={CALL_URL} onClick={(e) => openBooking(e, type)} text={text} size={size} />;
}
