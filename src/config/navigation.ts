export type NavigationItem = { label: string; href: string };

/** Navigation follows the homepage section order. */
export const siteNavigation: readonly NavigationItem[] = [
  { label: "Work", href: "/#selected-work" },
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/#experience" },
  { label: "Skills", href: "/#skills" },
  { label: "Tools", href: "/#toolkit" },
  { label: "Services", href: "/#services" },
  { label: "Education", href: "/#education" },
  { label: "Process", href: "/#process" },
  { label: "Contact", href: "/#contact" },
];
