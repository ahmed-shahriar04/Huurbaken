import { cn } from "@/lib/utils";

export function Checkbox({ className, invalid = false, ...props }) {
  return (
    <input
      type="checkbox"
      aria-invalid={invalid ? "true" : undefined}
      className={cn(
        "mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded border-line accent-teal",
        "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal/15",
        "aria-[invalid=true]:outline aria-[invalid=true]:outline-1 aria-[invalid=true]:outline-terracotta-deep",
        className
      )}
      {...props}
    />
  );
}