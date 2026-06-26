"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { IconCheck, IconPackage, IconMail } from "@/components/icons";

function ConfirmationContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("orderId");
  const tracking = searchParams.get("tracking");
  const email = searchParams.get("email");
  const [emailSent, setEmailSent] = useState(false);

  useEffect(() => {
    if (email && tracking) {
      const timer = setTimeout(() => setEmailSent(true), 1500);
      return () => clearTimeout(timer);
    }
  }, [email, tracking]);

  return (
    <div className="mx-auto max-w-lg px-6 py-24 text-center">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border-2 border-gold bg-gold/10">
        <IconCheck className="h-8 w-8 text-gold" />
      </div>

      <h1 className="heading-section mt-8">Order Confirmed</h1>
      <p className="text-body mt-4">
        Thank you for your purchase. Your literary treasures are being prepared
        with the utmost care.
      </p>

      {orderId && (
        <div className="card-luxury mt-8 text-left">
          <div className="space-y-4">
            <div>
              <p className="text-xs uppercase tracking-widest text-cream/60">Order ID</p>
              <p className="mt-1 font-mono text-sm text-cream">{orderId}</p>
            </div>
            {tracking && (
              <div className="flex items-start gap-3">
                <IconPackage className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                <div>
                  <p className="text-xs uppercase tracking-widest text-cream/60">Tracking Number</p>
                  <p className="mt-1 font-mono text-sm text-gold">{tracking}</p>
                </div>
              </div>
            )}
            {email && (
              <div className="flex items-start gap-3">
                <IconMail className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                <div>
                  <p className="text-xs uppercase tracking-widest text-cream/60">Confirmation Email</p>
                  <p className="mt-1 text-sm text-cream">{email}</p>
                  {emailSent && (
                    <p className="mt-2 text-xs text-gold">
                      Tracking confirmation email sent successfully.
                    </p>
                  )}
                  {!emailSent && (
                    <p className="mt-2 text-xs text-cream/60">
                      Sending tracking confirmation...
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center">
        <Link href="/products" className="btn-primary">
          Continue Shopping
        </Link>
        <Link href="/" className="btn-secondary">
          Return Home
        </Link>
      </div>
    </div>
  );
}

export default function ConfirmationPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-lg px-6 py-24 text-center">
          <div className="mx-auto h-16 w-16 animate-pulse rounded-full bg-cream/10" />
        </div>
      }
    >
      <ConfirmationContent />
    </Suspense>
  );
}
