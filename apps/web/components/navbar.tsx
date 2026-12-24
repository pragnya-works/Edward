"use client";

import { usePathname } from "next/navigation";
import { SiteHeader } from "@/components/landing/header/siteHeader";
import { useSession } from "@/lib/auth-client";
import "@/components/landing/landing.css";

export default function Navbar() {
  const { data: session, isPending } = useSession();
  const pathname = usePathname();

  if (session?.user || (isPending && pathname.startsWith("/chat/"))) {
    return null;
  }

  return <SiteHeader />;
}
