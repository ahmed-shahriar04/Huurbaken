import { cn } from "@/lib/utils";

export function Textarea({ className, invalid = false, ...props }) {
  return (
    <textarea
      aria-invalid={invalid ? "true" : undefined}
      className={cn(
        "min-h-28 w-full resize-y rounded-xl border border-line bg-white px-3.5 py-3 text-sm text-ink transition-colors",
        "placeholder:text-muted/60",
        "focus-visible:border-teal focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal/15",
        "aria-[invalid=true]:border-terracotta-deep aria-[invalid=true]:ring-terracotta/15",
        className
      )}
      {...props}
    />
  );
}