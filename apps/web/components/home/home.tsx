"use client";

import { Hero } from "@/components/home/hero";
import { TopFade } from "@/components/home/topFade";
import { useSession } from "@/lib/auth-client";
import { m } from "motion/react";
import { RecentProjects } from "@/components/home/recentProjects";
import { BlueprintBackground } from "@/components/home/blueprintBackground";
import { SessionLoader } from "@/components/layouts/sessionLoader";
import { useEffect, useSyncExternalStore, type ReactNode } from "react";
import {
  LOCATION_CHANGE_EVENT,
  quickScrollToRecentProjects,
} from "@edward/ui/lib/recentProjectsScroll";

function subscribeToLocationSearch(onStoreChange: () => void) {
  if (typeof window === "undefined") {
    return () => undefined;
  }

  window.addEventListener("popstate", onStoreChange);
  window.addEventListener(LOCATION_CHANGE_EVENT, onStoreChange);

  return () => {
    window.removeEventListener("popstate", onStoreChange);
    window.removeEventListener(LOCATION_CHANGE_EVENT, onStoreChange);
  };
}

function readLocationSearch() {
  if (typeof window === "undefined") {
    return "";
  }
  return window.location.search;
}



function SectionScrollHandler({
  userId,
}: {
  userId: string | undefined;
}) {
  const locationSearch = useSyncExternalStore(
    subscribeToLocationSearch,
    readLocationSearch,
    () => "",
  );
  const sectionTarget = new URLSearchParams(locationSearch).get("section");

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const hashTarget = window.location.hash.startsWith("#")
      ? window.location.hash.slice(1)
      : "";
    const requestedTarget = sectionTarget || hashTarget;
    if (requestedTarget !== "recent-projects") {
      return;
    }

    let intervalId: ReturnType<typeof setInterval> | undefined;
    let attempts = 0;
    const maxAttempts = 20;

    const tryScroll = () => {
      attempts += 1;
      const didScroll = quickScrollToRecentProjects();
      if (didScroll || attempts >= maxAttempts) {
        if (intervalId !== undefined) {
          clearInterval(intervalId);
        }
      }
    };

    tryScroll();
    if (attempts < maxAttempts) {
      intervalId = setInterval(tryScroll, 80);
    }

    return () => {
      if (intervalId !== undefined) {
        clearInterval(intervalId);
      }
    };
  }, [sectionTarget, userId]);

  return null;
}

interface HomeProps {
  landing: ReactNode;
}

export default function Home({ landing }: HomeProps) {
  const { data: session, isPending } = useSession();

  if (!session?.user) {
    return isPending ? <SessionLoader /> : landing;
  }

  return (
    <div className="flex flex-col h-full">
      <SectionScrollHandler userId={session.user.id} />
      <TopFade />
      <BlueprintBackground />
      <main className="flex-1">
        <Hero />
        <m.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <RecentProjects />
        </m.div>
      </main>
    </div>
  );
}
