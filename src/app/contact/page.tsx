import type { Metadata } from "next";
import { ContactPageClient } from "@/components/leads/ContactPageClient";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact MunirAhmed Flooring Installation in Jeddah, Saudi Arabia. Serving residential, commercial, and industrial projects nationwide.",
};

export default function ContactPage() {
  return <ContactPageClient />;
}
