import { cn } from "@/lib/utils";

export function Select({ className, invalid = false, children, ...props }) {
  return (
    <div className="relative">
      <select
        aria-invalid={invalid ? "true" : undefined}
        className={cn(
          "flex h-11 w-full cursor-pointer appearance-none rounded-xl border border-line bg-white pl-3.5 pr-10 text-sm text-ink transition-colors",
          "focus-visible:border-teal focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal/15",
          "aria-[invalid=true]:border-terracotta-deep aria-[invalid=true]:ring-terracotta/15",
          className
        )}
        {...props}
      >
        {children}
      </select>
      <i
        className="fa-solid fa-chevron-down pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs text-muted"
        aria-hidden="true"
      />
    </div>
  );
}