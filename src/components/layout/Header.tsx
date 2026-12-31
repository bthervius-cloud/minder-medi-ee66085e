import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Phone, Menu, X, ChevronDown } from "lucide-react";
import { phoneHref } from "@/lib/contact";
import { businessConfig } from "@/config/business";
import { navigationConfig } from "@/config/navigation";

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openMobileSection, setOpenMobileSection] = useState<string | null>(null);

  const toggleMobileSection = (section: string) => {
    setOpenMobileSection(openMobileSection === section ? null : section);
  };

  const services =
    navigationConfig.mainLinks.find((link) => link.label === "Services")?.subLinks || [];
  const serviceAreas =
    navigationConfig.mainLinks.find((link) => link.label === "Service Areas")?.subLinks || [];

  return (
    <header className="w-full bg-[#111111] text-white border-b border-white/10 sticky top-0 z-50">
      <div className="container mx-auto px-4 h-24 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 z-50">
          <img
            src={businessConfig.logoUrl}
            alt={businessConfig.logoAlt || businessConfig.businessName}
            className="h-20 w-auto"
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8">
          <nav className="flex items-center gap-6 text-sm font-medium text-gray-300">
            <Link to="/" className="hover:text-primary transition-colors">
              Home
            </Link>

            {/* Services Dropdown */}
            {services.length > 0 && (
              <div className="relative group">
                <button className="flex items-center gap-1 hover:text-primary transition-colors py-8">
                  Services <ChevronDown className="w-4 h-4" />
                </button>
                <div className="absolute top-full left-0 w-64 bg-[#1a1a1a] border border-white/10 rounded-sm shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible transition-all duration-200 flex flex-col py-2 max-h-[70vh] overflow-y-auto">
                  {services.map((service) => (
                    <Link
                      key={service.href}
                      to={service.href!}
                      className="px-4 py-2 hover:bg-white/5 hover:text-primary transition-colors"
                    >
                      {service.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Service Areas Dropdown */}
            {serviceAreas.length > 0 && (
              <div className="relative group">
                <button className="flex items-center gap-1 hover:text-primary transition-colors py-8">
                  Service Areas <ChevronDown className="w-4 h-4" />
                </button>
                <div className="absolute top-full left-0 w-48 bg-[#1a1a1a] border border-white/10 rounded-sm shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible transition-all duration-200 flex flex-col py-2 max-h-[70vh] overflow-y-auto">
                  {serviceAreas.map((area) => (
                    <Link
                      key={area.href}
                      to={area.href!}
                      className="px-4 py-2 hover:bg-white/5 hover:text-primary transition-colors"
                    >
                      {area.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <Link to="/about" className="hover:text-primary transition-colors">
              About Us
            </Link>

            <Link to="/" hash="photo-gallery" className="hover:text-primary transition-colors">
              Gallery
            </Link>
            <Link to="/contact" className="hover:text-primary transition-colors">
              Contact
            </Link>
          </nav>

          <div className="flex items-center gap-4">
            <a
              href={phoneHref()}
              className="flex items-center gap-2 text-white bg-white/10 hover:bg-white/20 px-4 py-2 rounded-md transition-colors text-sm font-medium"
            >
              <Phone className="w-4 h-4" />
              {businessConfig.phone}
            </a>
            <Button
              asChild
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-md"
            >
              <Link to={navigationConfig.cta.href}>{navigationConfig.cta.label}</Link>
            </Button>
          </div>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="lg:hidden text-white p-2 z-50"
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="lg:hidden absolute top-24 left-0 w-full bg-[#111111] border-b border-white/10 shadow-xl overflow-y-auto max-h-[calc(100vh-6rem)]"
        >
          <nav className="flex flex-col p-4 text-gray-300 font-medium">
            <Link
              to="/"
              className="py-3 border-b border-white/5"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Home
            </Link>

            {/* Mobile Services */}
            {services.length > 0 && (
              <div className="border-b border-white/5">
                <button
                  className="w-full flex items-center justify-between py-3"
                  aria-expanded={openMobileSection === "services"}
                  onClick={() => toggleMobileSection("services")}
                >
                  Services
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${openMobileSection === "services" ? "rotate-180" : ""}`}
                  />
                </button>
                {openMobileSection === "services" && (
                  <div className="flex flex-col pl-4 pb-3 space-y-3">
                    {services.map((service) => (
                      <Link
                        key={service.href}
                        to={service.href!}
                        className="text-gray-400 hover:text-white"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {service.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Mobile Service Areas */}
            {serviceAreas.length > 0 && (
              <div className="border-b border-white/5">
                <button
                  className="w-full flex items-center justify-between py-3"
                  aria-expanded={openMobileSection === "areas"}
                  onClick={() => toggleMobileSection("areas")}
                >
                  Service Areas
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${openMobileSection === "areas" ? "rotate-180" : ""}`}
                  />
                </button>
                {openMobileSection === "areas" && (
                  <div className="flex flex-col pl-4 pb-3 space-y-3">
                    {serviceAreas.map((area) => (
                      <Link
                        key={area.href}
                        to={area.href!}
                        className="text-gray-400 hover:text-white"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {area.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Mobile About Us */}
            <Link
              to="/about"
              className="py-3 border-b border-white/5 block"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              About Us
            </Link>

            <Link
              to="/"
              hash="photo-gallery"
              className="py-3 border-b border-white/5 block"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Gallery
            </Link>
            <Link
              to="/contact"
              className="py-3 border-b border-white/5"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Contact
            </Link>

            <div className="flex flex-col gap-3 mt-6">
              <a
                href={phoneHref()}
                className="flex items-center justify-center gap-2 text-white bg-white/10 hover:bg-white/20 px-4 py-3 rounded-md transition-colors text-sm font-medium"
              >
                <Phone className="w-4 h-4" />
                {businessConfig.phone}
              </a>
              <Button
                asChild
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-md py-6"
              >
                <Link to={navigationConfig.cta.href} onClick={() => setIsMobileMenuOpen(false)}>
                  {navigationConfig.cta.label}
                </Link>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
