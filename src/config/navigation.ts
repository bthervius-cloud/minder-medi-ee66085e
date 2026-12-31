import { servicesConfig } from "./services";
import { areasConfig } from "./areas";

export const navigationConfig = {
  mainLinks: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    {
      label: "Services",
      href: "/services",
      subLinks: servicesConfig.map((service) => ({
        label: service.name,
        href: `/services/${service.slug}`,
      })),
    },
    {
      label: "Service Areas",
      href: "/areas",
      subLinks: areasConfig.map((area) => ({
        label: area.city,
        href: `/areas/${area.slug}`,
      })),
    },
    { label: "Contact", href: "/contact" },
  ],
  cta: {
    label: "Get Free Quote",
    href: "/get-free-quote",
  },
};
