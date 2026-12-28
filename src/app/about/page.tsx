import type { Metadata } from "next";
import { AboutPageClient } from "@/components/about/AboutPageClient";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about MunirAhmed Flooring Installation in Jeddah, serving residential, commercial, and industrial projects across Saudi Arabia.",
};

export default function AboutPage() {
  return <AboutPageClient />;
}
