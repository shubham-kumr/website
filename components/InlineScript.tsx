"use client";

/** Runs while the HTML is parsed, before the first paint (see the Next.js "preventing flash" guide). */
export default function InlineScript({ html }: { html: string }) {
  return <script type={typeof window === "undefined" ? "text/javascript" : "text/plain"} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: html }} />;
}
