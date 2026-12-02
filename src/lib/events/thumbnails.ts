/**
 * Curated event thumbnails already present in /public. Every seeded event has
 * a title-appropriate image; admin can override it on the edit form.
 */
export const EVENT_THUMBNAILS = [
  { src: "/Elocution.jpg", label: "Speak to the Stars" },
  { src: "/ff%20zone%20arena.jpg", label: "Final Zone Arena" },
  { src: "/menhindi.jpg", label: "Starlit Hands" },
  { src: "/solo%20dance.jpg", label: "Cosmic Choreography (Solo Dance)" },
  { src: "/group%20dance.jpg", label: "Cosmic Choreography (Group Dance)" },
  { src: "/ramp%20walk.jpg", label: "Face of Galaxia" },
  { src: "/box%20cricket.jpg", label: "Boundary Breakers" },
  { src: "/carrom.jpg", label: "Orbit Strike" },
  { src: "/vollyball%20male.jpg", label: "Comic Smashes (Men)" },
  { src: "/vollyball%20femail.jpg", label: "Comic Smashes (Women)" },
  { src: "/body%20posing.jpg", label: "Titans of Anantara" },
  { src: "/stock%20the%20shock.jpg", label: "Stalk the Stock" },
  { src: "/case%20tho%20banta%20hai.jpg", label: "Case Toh Banta Hai" },
  { src: "/into%20the%20advise.jpg", label: "Into the Adverse" },
  { src: "/debate.jpg", label: "Clash of Minds" },
  { src: "/party%20make%20up.jpg", label: "Infinite Glam" },
  { src: "/singing.jpg", label: "Echo of Orbit" },
  { src: "/Rap.jpg", label: "Cosmic Cypher" },
  { src: "/treasure%20hunt.jpg", label: "Unlock the Infinity" },
  { src: "/bgmi.jpg", label: "Space Battle" },
  { src: "/bizz%20words.jpg", label: "Bizz-War" },
] as const;

/** Best available thumbnail for a title that has no stored image yet. */
export function thumbnailForTitle(title: string): string {
  const value = title.toLowerCase();
  if (value.includes("elocution") || value.includes("speak to the stars")) {
    return "/Elocution.jpg";
  }
  if (value.includes("final zone") || value.includes("free fire")) {
    return "/ff%20zone%20arena.jpg";
  }
  if (value.includes("mehndi") || value.includes("starlit")) return "/menhindi.jpg";
  if (value.includes("dance") && value.includes("group")) return "/group%20dance.jpg";
  if (value.includes("dance")) return "/solo%20dance.jpg";
  if (value.includes("ramp") || value.includes("galaxia")) return "/ramp%20walk.jpg";
  if (value.includes("cricket") || value.includes("boundary")) return "/box%20cricket.jpg";
  if (value.includes("carrom") || value.includes("orbit strike") || value.includes("chess")) {
    return "/carrom.jpg";
  }
  if (value.includes("football") || value.includes("volleyball") || value.includes("comic smashes")) {
    return "/vollyball%20male.jpg";
  }
  if (value.includes("posing") || value.includes("titans")) return "/body%20posing.jpg";
  if (value.includes("stock") || value.includes("stalk")) return "/stock%20the%20shock.jpg";
  if (value.includes("case") || value.includes("sale star")) return "/case%20tho%20banta%20hai.jpg";
  if (value.includes("adverse") || value.includes("management event")) {
    return "/into%20the%20advise.jpg";
  }
  if (value.includes("debate") || value.includes("clash of minds")) return "/debate.jpg";
  if (value.includes("makeup") || value.includes("make up") || value.includes("glam")) {
    return "/party%20make%20up.jpg";
  }
  if (value.includes("sing") || value.includes("echo of orbit")) return "/singing.jpg";
  if (value.includes("rap") || value.includes("cypher")) return "/Rap.jpg";
  if (value.includes("treasure") || value.includes("unlock the infinity")) {
    return "/treasure%20hunt.jpg";
  }
  if (value.includes("bgmi") || value.includes("space battle")) return "/bgmi.jpg";
  if (value.includes("brand") || value.includes("bizz")) return "/bizz%20words.jpg";
  return "/images/logo-trim.png";
}
