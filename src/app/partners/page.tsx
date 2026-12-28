import type { Metadata } from "next";
import { PartnersPageClient } from "@/components/partners/PartnersPageClient";

export const metadata: Metadata = {
  title: "Installation Partner Program",
  description:
    "Partner with MunirAhmed for reliable flooring installation support across Saudi Arabia. Ideal for flooring shops, suppliers, interior designers, and contractors.",
};

export default function PartnersPage() {
  return <PartnersPageClient />;
}
