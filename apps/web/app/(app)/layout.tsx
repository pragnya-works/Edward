import type { ReactNode } from "react";

import "@edward/ui/globals.css";
import "@edward/ui/sonner.css";
import { Providers } from "./providers";
import ConditionalSidebarLayout from "@/components/layouts/conditionalSidebarLayout";
import Navbar from "@/components/navbar";

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <Providers>
      <ConditionalSidebarLayout>
        <Navbar />
        {children}
      </ConditionalSidebarLayout>
    </Providers>
  );
}
