export function LogoMark({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true" className="shrink-0">
      <rect width="100" height="100" rx="24" fill="#0b1250" />
      <path d="M68 34.5A27 27 0 1 0 68 69.5" fill="none" stroke="#fff" strokeWidth="9.5" strokeLinecap="round" />
      <path d="M43 55l5.5 8L71 33" fill="none" stroke="#7036ff" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
/** tone: "light" = on dark/purple backgrounds (white wordmark); "dark" = on light backgrounds (navy + purple wordmark) */
export function Logo({ tone = "dark", size = 28, text = true }: { tone?: "light" | "dark"; size?: number; text?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2 leading-none">
      <LogoMark size={size} />
      {text && (
        <span className="font-sans font-bold tracking-tight" style={{ fontSize: size * 0.72 }}>
          <span className={tone === "light" ? "text-white" : "text-navy"}>Close</span>
          <span className={tone === "light" ? "text-white" : "text-brand"}>Clock</span>
        </span>
      )}
    </span>
  );
}
