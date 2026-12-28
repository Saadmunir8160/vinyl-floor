import type { Metadata } from "next";
import { RequestQuoteClient } from "@/components/leads/RequestQuoteClient";

export const metadata: Metadata = {
  title: "Request a Project Quote",
  description:
    "Request a tailored flooring installation quote from MunirAhmed across Saudi Arabia. Share your project area, city, and flooring service.",
};

export default function RequestQuotePage() {
  return <RequestQuoteClient />;
}
