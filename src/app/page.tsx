import type { Metadata } from "next";
import { CreAIveConditioner } from "@/components/ui/landing-page";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return <CreAIveConditioner />;
}
