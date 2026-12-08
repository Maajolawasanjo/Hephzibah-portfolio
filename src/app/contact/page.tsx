import type { Metadata } from "next";
import { Contact } from "@/components/home/contact";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Hephie Creatives for brand identity, logo design and creative collaborations.",
};

export default function ContactPage() {
  return <Contact />;
}