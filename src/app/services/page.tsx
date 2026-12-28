import type { Metadata } from "next";
import { ServicesIndexClient } from "@/components/services/ServicesIndexClient";

export const metadata: Metadata = {
  title: "Flooring Installation Services",
  description:
    "Professional installation for Vinyl, LVT, Carpet Tiles, PVC, Tile, Self-Leveling, and Epoxy flooring across Saudi Arabia.",
};

export default function ServicesPage() {
  return <ServicesIndexClient />;
}
