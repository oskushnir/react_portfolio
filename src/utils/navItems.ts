export const navItems = [
  { name: "home", to: "/" },
  { name: "projects", to: "projects" },
  { name: "skills", to: "skills" },
  { name: "contacts", to: "contacts" },
] as const;

export type NavItemsType = (typeof navItems)[number];
