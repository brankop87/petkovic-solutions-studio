import { ogSize, renderHomeCard } from "@/lib/og-home";

export const alt = "Petkovic Solutions - a website that brings in calls, at a price you know upfront";
export const size = ogSize;
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderHomeCard({
    titleTop: "A website that brings in calls,",
    titleAccent: "at a price you know upfront.",
    subtitle: ["Websites for barbershops, salons, cleaning and auto shops.", "Free estimate first."],
    tag: "From $700",
  });
}
