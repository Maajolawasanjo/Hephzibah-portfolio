export type NavigationItem = { label: string; href: string };

/** Dedicated routes: home previews content; category pages provide the detail. */
export const siteNavigation: readonly NavigationItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Work", href: "/projects" },
  { label: "Expertise", href: "/expertise" },
  { label: "Experience", href: "/experience" },
  { label: "Education", href: "/education" },
  { label: "Services", href: "/services" },
];