import { cn } from "@/lib/utils";

export function Input({ className, invalid = false, ...props }) {
  return (
    <input
      aria-invalid={invalid ? "true" : undefined}
      className={cn(
        "flex h-11 w-full rounded-xl border border-line bg-white px-3.5 text-sm text-ink transition-colors",
        "placeholder:text-muted/60",
        "focus-visible:border-teal focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal/15",
        "aria-[invalid=true]:border-terracotta-deep aria-[invalid=true]:ring-terracotta/15",
        "disabled:cursor-not-allowed disabled:opacity-60",
        className
      )}
      {...props}
    />
  );
}