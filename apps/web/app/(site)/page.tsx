import type { Metadata } from "next";
import { Landing } from "@/components/landing/landing";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: { absolute: "Edward: ask for a web app, get a working preview" },
  description:
    "Describe a web app in chat. Edward writes the code, builds it in a sandbox and shows you a preview. An experimental project with its source on GitHub.",
};

export default function LandingPage() {
  return <Landing />;
}
