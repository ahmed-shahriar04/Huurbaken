import { cn } from "@/lib/utils";

/** Brand mark: a home with a warm light, on a deep-teal tile. */
export function LogoMark({ className }) {
  return (
    <svg
      viewBox="0 0 48 48"
      aria-hidden="true"
      focusable="false"
      className={cn("h-9 w-9 shrink-0", className)}
    >
      <rect width="48" height="48" rx="13" fill="#234E52" />
      <path
        d="M24 11.5 36.5 22v15.5h-25V22Z"
        fill="none"
        stroke="#F7F4EE"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <circle cx="24" cy="22" r="2.6" fill="#F7F4EE" />
      <path d="M20.5 37.5v-6.5a3.5 3.5 0 0 1 7 0v6.5Z" fill="#C96A4B" />
    </svg>
  );
}

export function Logo({ className }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark />
      <span className="text-lg font-semibold tracking-tight text-teal">Huurbaken</span>
    </span>
  );
}