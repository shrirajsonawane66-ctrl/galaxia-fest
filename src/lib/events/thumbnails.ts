/**
 * Curated event thumbnails already present in /public. Every seeded event has
 * a title-appropriate image; admin can override it on the edit form.
 */
export const EVENT_THUMBNAILS = [
  { src: "/events/2.png", label: "Speak to the Stars" },
  { src: "/events/3.png", label: "Final Zone Arena" },
  { src: "/events/4.png", label: "Starlit Hands" },
  { src: "/solo%20dance.jpg", label: "Cosmic Choreography (Solo Dance)" },
  { src: "/group%20dance.jpg", label: "Cosmic Choreography (Group Dance)" },
  { src: "/events/18.png", label: "Face of Galaxia" },
  { src: "/box%20cricket.jpg", label: "Boundary Breakers" },
  { src: "/events/6.png", label: "Orbit Strike" },
  { src: "/events/8.png", label: "Astro Legends" },
  { src: "/vollyball%20male.jpg", label: "Comic Smashes (Men)" },
  { src: "/vollyball%20femail.jpg", label: "Comic Smashes (Women)" },
  { src: "/events/19.png", label: "Titans of Anantara" },
  { src: "/events/10.png", label: "Stalk the Stock" },
  { src: "/events/11.png", label: "Case Toh Banta Hai" },
  { src: "/events/9.png", label: "Into the Adverse" },
  { src: "/events/12.png", label: "Clash of Minds" },
  { src: "/events/13.png", label: "Infinite Glam" },
  { src: "/events/14.png", label: "Echo of Orbit" },
  { src: "/events/1.png", label: "Cosmic Cypher" },
  { src: "/treasure%20hunt.jpg", label: "Unlock the Infinity" },
  { src: "/events/17.png", label: "Space Battle" },
  { src: "/events/20.png", label: "Bizz-War" },
  { src: "/events/21.png", label: "Brand Battle" },
  { src: "/events/22.png", label: "Sale Star" },
  { src: "/events/23.png", label: "Mind Masters" },
] as const;

/** Best available thumbnail for a title that has no stored image yet. */
export function thumbnailForTitle(title: string): string {
  const value = title.toLowerCase();
  if (value.includes("elocution") || value.includes("speak to the stars")) {
    return "/events/2.png";
  }
  if (value.includes("final zone") || value.includes("free fire")) {
    return "/events/3.png";
  }
  if (value.includes("mehndi") || value.includes("starlit")) return "/events/4.png";
  if (value.includes("dance") && value.includes("group")) return "/group%20dance.jpg";
  if (value.includes("dance")) return "/solo%20dance.jpg";
  if (value.includes("ramp") || value.includes("galaxia")) return "/events/18.png";
  if (value.includes("cricket") || value.includes("boundary")) return "/box%20cricket.jpg";
  if (value.includes("carrom") || value.includes("orbit strike")) return "/events/6.png";
  if (value.includes("chess") || value.includes("mind master")) return "/events/23.png";
  if (value.includes("football") || value.includes("astro legend") || value.includes("astro agent")) {
    return "/events/8.png";
  }
  if (value.includes("volleyball") || value.includes("comic smashes")) {
    return "/vollyball%20male.jpg";
  }
  if (value.includes("posing") || value.includes("titans")) return "/events/19.png";
  if (value.includes("stock") || value.includes("stalk")) return "/events/10.png";
  if (value.includes("case")) return "/events/11.png";
  if (value.includes("sale star")) return "/events/22.png";
  if (value.includes("adverse") || value.includes("management event")) {
    return "/events/9.png";
  }
  if (value.includes("debate") || value.includes("clash of minds")) return "/events/12.png";
  if (value.includes("makeup") || value.includes("make up") || value.includes("glam")) {
    return "/events/13.png";
  }
  if (value.includes("sing") || value.includes("echo of orbit")) return "/events/14.png";
  if (value.includes("rap") || value.includes("cypher")) return "/events/1.png";
  if (value.includes("treasure") || value.includes("unlock the infinity")) {
    return "/treasure%20hunt.jpg";
  }
  if (value.includes("bgmi") || value.includes("space battle")) return "/events/17.png";
  if (value.includes("brand")) return "/events/21.png";
  if (value.includes("bizz")) return "/events/20.png";
  return "/images/logo-trim.png";
}
