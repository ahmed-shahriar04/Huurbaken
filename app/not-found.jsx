import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-sand p-6 text-center">
      <h1 className="text-8xl font-bold text-teal">404</h1>
      <h2 className="mt-4 text-2xl font-semibold text-ink">Page not found</h2>
      <p className="mt-2 text-muted">The page you are looking for does not exist or has been moved.</p>
      <Link href="/" className={`${buttonVariants({ variant: "accent" })} mt-8`}>
        Return Home
      </Link>
    </div>
  );
}
