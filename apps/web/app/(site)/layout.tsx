import type { Viewport } from "next";
import type { ReactNode } from "react";

import "./site.css";
import { SiteHeader } from "@/components/landing/header/siteHeader";

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#060708",
};

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteHeader />
      {children}
    </>
  );
}
