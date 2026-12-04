import { ogSize, renderHomeCard } from "@/lib/og-home";

export const alt = "Petkovic Solutions - see your new website before you pay a dollar";
export const size = ogSize;
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderHomeCard({
    titleTop: "See your new website",
    titleAccent: "before you pay a dollar.",
    subtitle: ["Websites for barbershops, salons, cleaning and auto shops.", "Free preview first."],
    tag: "No upfront payment",
  });
}
