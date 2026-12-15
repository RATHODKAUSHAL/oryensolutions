"use client";

import { useEffect } from "react";

import { trackEvent } from "@/lib/analytics";

function channelFor(href: string) {
  if (href.startsWith("tel:")) return "phone";
  if (href.startsWith("mailto:")) return "email";
  if (href.includes("wa.me") || href.includes("whatsapp.com")) return "whatsapp";
  return null;
}

/** Records clicks on phone, email and WhatsApp links anywhere on the site as GA4 "contact_click" events. */
export function ContactClickTracker() {
  useEffect(() => {
    function handleClick(event: MouseEvent) {
      const link = (event.target as Element | null)?.closest?.("a[href]");
      if (!link) return;
      const channel = channelFor(link.getAttribute("href") ?? "");
      if (channel) trackEvent("contact_click", { channel, page_path: window.location.pathname });
    }

    document.addEventListener("click", handleClick, { capture: true });
    return () => document.removeEventListener("click", handleClick, { capture: true });
  }, []);

  return null;
}
