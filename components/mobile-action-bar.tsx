"use client";

import Link from "next/link";
import { MapPin, RefreshCw } from "lucide-react";
import { track } from "@/lib/analytics";

export function MobileActionBar() {
  return (
    <nav className="mobile-action-bar md:hidden" aria-label="Quick actions">
      <Link href="/coverage" className="mobile-action-primary" onClick={() => track("hero_cta_clicked", { action: "mobile_coverage_dock" })}>
        <MapPin className="size-4" />
        Check coverage
      </Link>
      <a href="https://portal.cheetahnet.co.ug/" target="_blank" rel="noreferrer" className="mobile-action-secondary" onClick={() => track("renewal_portal_clicked", { source: "mobile_dock" })}>
        <RefreshCw className="size-4" />
        Renew
      </a>
    </nav>
  );
}
