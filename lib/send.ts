/** Posts a form's answers as JSON. Throws when they did not arrive. */
export async function send(url: string, answers: Record<string, string>) {
  const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(answers) });
  // Some form services answer 200 even when they refuse a message, and say so in the body
  const reply = await res.json().catch(() => ({}));
  if (!res.ok || String(reply.success) === "false") throw new Error(reply.message ?? String(res.status));
}
