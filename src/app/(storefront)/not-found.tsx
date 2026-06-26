import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-lg flex-col items-center justify-center px-6 py-24 text-center">
      <p className="font-serif text-sm uppercase tracking-[0.3em] text-gold">
        404
      </p>
      <h1 className="heading-section mt-4">Page Not Found</h1>
      <p className="text-body mt-4">
        The page you seek has wandered off the trail. Let us guide you back.
      </p>
      <Link href="/" className="btn-primary mt-8">
        Return Home
      </Link>
    </div>
  );
}
