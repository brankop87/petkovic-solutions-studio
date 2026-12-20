import { ogSize, renderHomeCard } from "@/lib/og-home";

// Srpska kartica za /sr i podstrane (giveaway ima svoju).
export const alt = "Petkovic Solutions - sajt koji donosi pozive, po ceni koju znaš unapred";
export const size = ogSize;
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderHomeCard({
    titleTop: "Sajt koji donosi pozive,",
    titleAccent: "po ceni koju znaš unapred.",
    subtitle: ["Sajtovi za berbernice, salone, servise za čišćenje i auto-servise.", "Prvo besplatna procena."],
    tag: "Od 400 €",
  });
}
