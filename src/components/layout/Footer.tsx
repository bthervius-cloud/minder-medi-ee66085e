import { Link } from "@tanstack/react-router";
import { Instagram, Facebook } from "lucide-react";
import { businessConfig } from "@/config/business";
import { navigationConfig } from "@/config/navigation";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const services =
    navigationConfig.mainLinks.find((link) => link.label === "Services")?.subLinks || [];
  const serviceAreas =
    navigationConfig.mainLinks.find((link) => link.label === "Service Areas")?.subLinks || [];

  return (
    <footer className="bg-[#0a0a0a] text-gray-300 pt-16 pb-8 border-t border-white/10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12 text-center md:text-left">
          {/* Brand & Socials */}
          <div className="lg:col-span-1 flex flex-col items-center md:items-start">
            <Link to="/" className="inline-block mb-6">
              <img
                src={businessConfig.logoUrl}
                alt={businessConfig.logoAlt || businessConfig.businessName}
                className="h-24 w-auto"
                loading="lazy"
                decoding="async"
              />
            </Link>
            <div className="flex items-center justify-center md:justify-start gap-4 mb-6">
              {businessConfig.socialLinks.instagram && (
                <a
                  href={businessConfig.socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="hover:text-primary transition-colors"
                >
                  <Instagram className="w-5 h-5" />
                </a>
              )}
              {businessConfig.socialLinks.facebook && (
                <a
                  href={businessConfig.socialLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="hover:text-primary transition-colors"
                >
                  <Facebook className="w-5 h-5" />
                </a>
              )}
              {businessConfig.googleBusinessProfileUrl && (
                <a
                  href={businessConfig.googleBusinessProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Google Business Profile"
                  className="hover:text-primary transition-colors"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" />
                  </svg>
                </a>
              )}
            </div>
          </div>

          {/* Business Links */}
          <div className="flex flex-col items-center md:items-start">
            <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-6">Business</h4>
            <ul className="space-y-3 text-sm flex flex-col items-center md:items-start">
              <li>
                <Link to="/" className="hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/" hash="photo-gallery" className="hover:text-primary transition-colors">
                  Gallery
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-primary transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          {services.length > 0 && (
            <div className="flex flex-col items-center md:items-start">
              <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-6">
                Services
              </h4>
              <ul className="space-y-3 text-sm flex flex-col items-center md:items-start">
                {services.map((service) => (
                  <li key={service.href}>
                    <Link to={service.href!} className="hover:text-primary transition-colors">
                      {service.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Service Areas */}
          {serviceAreas.length > 0 && (
            <div className="flex flex-col items-center md:items-start">
              <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-6">
                Service Areas
              </h4>
              <ul className="space-y-3 text-sm flex flex-col items-center md:items-start">
                {serviceAreas.map((area) => (
                  <li key={area.href}>
                    <Link to={area.href!} className="hover:text-primary transition-colors">
                      {area.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Operating Hours */}
          <div className="flex flex-col items-center md:items-start">
            <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-6">
              Operating Hours
            </h4>
            <ul className="space-y-3 text-sm w-full max-w-[200px] md:max-w-none">
              {businessConfig.businessHours.map((entry, i) => (
                <li key={i} className="flex justify-between gap-4">
                  <span>{entry.days}:</span>
                  <span>{entry.hours}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 mt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-center md:text-left">
          <p>
            © {businessConfig.businessName} {currentYear}
          </p>
          <div className="flex items-center justify-center md:justify-end gap-4">
            <Link to="/terms-and-conditions" className="hover:text-primary transition-colors">
              Terms & Conditions
            </Link>
            <Link to="/privacy-policy" className="hover:text-primary transition-colors">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
