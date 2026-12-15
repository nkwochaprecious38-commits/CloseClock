"use client";
export function BuyButton({ link, userId, email, label }: { link?: string; userId: string; email: string; label: string }) {
  if (!link) return <button disabled className="btn btn-outline w-full opacity-60">Payment link not configured</button>;
  const url = new URL(link); url.searchParams.set("client_reference_id", userId); if (email) url.searchParams.set("prefilled_email", email);
  return <a href={url.toString()} className="btn btn-brand w-full">{label}</a>;
}
