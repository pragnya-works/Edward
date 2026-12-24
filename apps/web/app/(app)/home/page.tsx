import type { Metadata } from "next";
import Home from "@/components/home/home";
import { Landing } from "@/components/landing/landing";

export const metadata: Metadata = {
  robots: { index: false },
};

export default function HomePage() {
  return <Home landing={<Landing />} />;
}
