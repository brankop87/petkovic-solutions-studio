import { ogSize, renderHomeCard } from "@/lib/og-home";

// Srpska kartica za /sr i podstrane (giveaway ima svoju).
export const alt = "Petkovic Solutions - pogledaj svoj novi sajt pre nego što platiš";
export const size = ogSize;
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderHomeCard({
    titleTop: "Pogledaj svoj novi sajt",
    titleAccent: "pre nego što platiš.",
    subtitle: ["Sajtovi za berbernice, salone, servise za čišćenje i auto-servise.", "Prvo besplatan preview."],
    tag: "Bez plaćanja unapred",
  });
}
