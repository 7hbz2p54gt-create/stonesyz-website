"use client";

import { SpeedInsights } from "@vercel/speed-insights/next";

/**
 * Real-user page speed (Core Web Vitals) on every page (owner 2026-12-12: every
 * page of every product). The address query is dropped before sending, like the
 * Panzo app (campaign tags and searches never leave the site in a report).
 */
export default function SpeedInsightsNoQuery() {
  return (
    <SpeedInsights
      beforeSend={(event) => {
        const i = event.url.indexOf("?");
        return { ...event, url: i >= 0 ? event.url.slice(0, i) : event.url };
      }}
    />
  );
}
