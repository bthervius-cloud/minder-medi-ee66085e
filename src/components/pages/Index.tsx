import { HeroMedia } from "@/components/HeroMedia";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { Phone } from "lucide-react";
import { businessConfig } from "@/config/business";
import { servicesConfig } from "@/config/services";
import { areasConfig } from "@/config/areas";
import { integrationsConfig } from "@/config/integrations";
import { phoneHref, emailHref } from "@/lib/contact";

const galleryPlaceholders = [
  { label: "Project Photo Placeholder 1" },
  { label: "Project Photo Placeholder 2" },
  { label: "Project Photo Placeholder 3" },
  { label: "Project Photo Placeholder 4" },
  { label: "Project Photo Placeholder 5" },
  { label: "Project Photo Placeholder 6" },
  { label: "Project Photo Placeholder 7" },
  { label: "Project Photo Placeholder 8" },
];

export default function Index() {
  // Build YouTube embed URL from video ID
  const youtubeEmbedUrl =
    integrationsConfig.youtubeVideoId &&
    integrationsConfig.youtubeVideoId !== "YOUR_YOUTUBE_VIDEO_ID"
      ? `https://www.youtube-nocookie.com/embed/${integrationsConfig.youtubeVideoId}`
      : null;

  const telHref = phoneHref();

  return (
    <>
      <div className="flex flex-col min-h-screen">
        {/* Hero Section */}
        <section className="relative h-[100vh] min-h-[680px] md:min-h-[700px] flex items-center justify-center bg-[#1a1a1a] overflow-hidden">
          <HeroMedia
            imageUrl={integrationsConfig.heroPosterUrl}
            videoUrl={integrationsConfig.heroVideoUrl}
          />
          <div className="absolute inset-0 bg-black/40" />

          <div className="container relative z-10 mx-auto px-4 text-center md:text-left pt-16">
            <div className="max-w-4xl">
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight md:leading-none lg:leading-none">
                {businessConfig.primaryServiceCategory} in {businessConfig.city},{" "}
                {businessConfig.state}
              </h1>
              <p className="text-lg md:text-2xl text-gray-200 mb-10 font-medium">
                {businessConfig.tagline}
              </p>
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <Button
                  asChild
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 py-6 text-lg rounded-sm w-full sm:w-auto"
                >
                  <Link to="/get-free-quote">Get Free Quote</Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="bg-white hover:bg-gray-100 text-black border-white font-semibold px-8 py-6 text-lg rounded-sm w-full sm:w-auto"
                >
                  <a href={telHref}>{businessConfig.phone}</a>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        {servicesConfig.length > 0 && (
          <section className="py-20 bg-[#f8f8f8]">
            <div className="container mx-auto px-4">
              <h3 className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-8 text-center md:text-left">
                Our Services
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {servicesConfig.map((service) => (
                  <Link
                    key={service.slug}
                    to="/services/$serviceId"
                    params={{ serviceId: service.slug }}
                    aria-label={`View ${service.name} services`}
                    className="bg-white shadow-sm overflow-hidden group cursor-pointer flex flex-col h-full"
                  >
                    <div className="relative h-64 overflow-hidden">
                      <img
                        src={service.imageUrl}
                        alt={service.imageAlt}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                        decoding="async"
                      />
                      <div className="absolute bottom-4 left-4 bg-black/80 text-white px-4 py-2 font-bold text-lg flex items-center gap-2 group-hover:bg-primary transition-colors">
                        {service.name} <span className="text-xl leading-none">→</span>
                      </div>
                    </div>
                    <div className="p-6 flex-grow">
                      <p className="text-gray-600 leading-relaxed text-sm">
                        {service.shortDescription}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* About Section */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h3 className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-4">
                  About Us
                </h3>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight md:leading-none">
                  Reliable {businessConfig.primaryServiceCategory} Provider
                </h2>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                  {businessConfig.businessName} was built on the belief that great results come from
                  craft, not shortcuts. As a full-service provider rooted in {businessConfig.city},{" "}
                  {businessConfig.state} since {businessConfig.establishedYear}, our focus has
                  always been on thoughtful work, clear communication, and pride in every project.
                </p>
                <Button
                  asChild
                  className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 rounded-sm text-base"
                >
                  <Link to="/about">More About Us</Link>
                </Button>
              </div>
              <div className="flex justify-center lg:justify-end">
                <div className="w-full max-w-4xl aspect-[4/3] rounded-sm shadow-xl bg-gray-200 flex flex-col items-center justify-center gap-3">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-16 h-16 text-gray-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M17 20h5v-2a4 4 0 00-5-3.87M9 20H4v-2a4 4 0 015-3.87m6 5.87H9m8-10a4 4 0 11-8 0 4 4 0 018 0z"
                    />
                  </svg>
                  <p className="text-gray-500 text-sm font-medium uppercase tracking-widest">
                    Owner / Team Photo Placeholder
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="py-24 bg-[#111111] text-white">
          <div className="container mx-auto px-4">
            <div className="mb-16 md:w-2/3">
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">
                How It Works
              </h3>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                The {businessConfig.businessName} Process
              </h2>
              <p className="text-xl text-gray-400">
                A clear, straightforward approach designed to keep your project organized, on track,
                and built the right way from start to finish.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-[#1a1a1a] p-8 rounded-sm relative overflow-hidden group hover:bg-[#222222] transition-colors">
                <h4 className="text-lg font-bold uppercase tracking-wider mb-4">
                  Initial Consultation
                </h4>
                <p className="text-gray-400 text-sm leading-relaxed relative z-10">
                  We start with a conversation about your goals, ideas, and budget. This helps us
                  understand exactly what you're looking to build or improve before anything else
                  begins.
                </p>
                <div className="absolute bottom-2 right-4 text-7xl font-bold text-white/5 z-0 group-hover:text-primary/10 transition-colors">
                  01
                </div>
              </div>
              <div className="bg-[#1a1a1a] p-8 rounded-sm relative overflow-hidden group hover:bg-[#222222] transition-colors">
                <h4 className="text-lg font-bold uppercase tracking-wider mb-4">
                  Planning & Design
                </h4>
                <p className="text-gray-400 text-sm leading-relaxed relative z-10">
                  We map out the details of your project, from layout and structure to materials and
                  approach. Everything is planned with function, style, and long-term value in mind.
                </p>
                <div className="absolute bottom-2 right-4 text-7xl font-bold text-white/5 z-0 group-hover:text-primary/10 transition-colors">
                  02
                </div>
              </div>
              <div className="bg-[#1a1a1a] p-8 rounded-sm relative overflow-hidden group hover:bg-[#222222] transition-colors">
                <h4 className="text-lg font-bold uppercase tracking-wider mb-4">
                  Project Preparation
                </h4>
                <p className="text-gray-400 text-sm leading-relaxed relative z-10">
                  Before work begins, we handle the groundwork including permits, scheduling, and
                  coordination so your project is set up for a smooth start.
                </p>
                <div className="absolute bottom-2 right-4 text-7xl font-bold text-white/5 z-0 group-hover:text-primary/10 transition-colors">
                  03
                </div>
              </div>
              <div className="bg-[#1a1a1a] p-8 rounded-sm relative overflow-hidden group hover:bg-[#222222] transition-colors">
                <h4 className="text-lg font-bold uppercase tracking-wider mb-4">Execution Phase</h4>
                <p className="text-gray-400 text-sm leading-relaxed relative z-10">
                  This is where everything comes together. Our team handles the installation and
                  labor with attention to detail, keeping quality and consistency at the forefront.
                </p>
                <div className="absolute bottom-2 right-4 text-7xl font-bold text-white/5 z-0 group-hover:text-primary/10 transition-colors">
                  04
                </div>
              </div>
              <div className="bg-[#1a1a1a] p-8 rounded-sm relative overflow-hidden group hover:bg-[#222222] transition-colors">
                <h4 className="text-lg font-bold uppercase tracking-wider mb-4">
                  Progress & Communication
                </h4>
                <p className="text-gray-400 text-sm leading-relaxed relative z-10">
                  Throughout the project, we keep you updated so you always know what's happening,
                  what's next, and how things are progressing.
                </p>
                <div className="absolute bottom-2 right-4 text-7xl font-bold text-white/5 z-0 group-hover:text-primary/10 transition-colors">
                  05
                </div>
              </div>
              <div className="bg-[#1a1a1a] p-8 rounded-sm relative overflow-hidden group hover:bg-[#222222] transition-colors">
                <h4 className="text-lg font-bold uppercase tracking-wider mb-4">
                  Final Walkthrough
                </h4>
                <p className="text-gray-400 text-sm leading-relaxed relative z-10">
                  Before wrapping up, we go through the finished project with you to make sure
                  everything meets expectations and is completed the right way.
                </p>
                <div className="absolute bottom-2 right-4 text-7xl font-bold text-white/5 z-0 group-hover:text-primary/10 transition-colors">
                  06
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Video Section */}
        {youtubeEmbedUrl && (
          <section className="py-24 bg-gray-50 border-t border-gray-100">
            <div className="container mx-auto px-4">
              <div className="text-center mb-12 max-w-3xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                  A Closer Look at {businessConfig.businessName}
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed">
                  This video highlights the people, process, and purpose behind{" "}
                  {businessConfig.businessName}, including how the team approaches projects and
                  delivers quality work.
                </p>
              </div>
              <div className="max-w-[1100px] mx-auto bg-white p-2 md:p-4 rounded-lg shadow-xl">
                <div className="relative w-full aspect-video rounded-md overflow-hidden bg-gray-100">
                  <iframe
                    src={youtubeEmbedUrl}
                    title={`${businessConfig.businessName} video`}
                    className="absolute top-0 left-0 w-full h-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                    loading="lazy"
                  ></iframe>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Gallery Section */}
        <section id="photo-gallery" className="py-24 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h3 className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-4">
                Photo Gallery
              </h3>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900">See Our Work</h2>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {galleryPlaceholders.map((item, index) => (
                <div
                  key={index}
                  className="aspect-square bg-gray-200 rounded-sm flex flex-col items-center justify-center gap-2 border border-gray-300"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-10 h-10 text-gray-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1}
                  >
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                    <circle cx="8.5" cy="8.5" r="1.5" />
                    <polyline points="21 15 16 10 5 21" />
                  </svg>
                  <p className="text-gray-500 text-xs font-medium text-center px-2">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Service Areas & Contact Section */}
        <section id="request-free-quote" className="py-24 bg-white border-t border-gray-100">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
              {/* Left Column: Contact Info */}
              <div>
                <h2 className="text-3xl font-bold mb-8">Request A Free Quote</h2>

                <div className="flex flex-col gap-4 mb-10">
                  <a
                    href={telHref}
                    className="flex items-center gap-3 text-lg text-gray-700 hover:text-primary font-medium"
                  >
                    <Phone className="w-5 h-5 text-gray-400" />
                    {businessConfig.phone}
                  </a>
                </div>

                <div className="bg-gray-50 p-8 rounded-sm border border-gray-200 flex flex-col justify-center h-full">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    Ready to Talk With {businessConfig.businessName}?
                  </h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    For questions about {businessConfig.primaryServiceCategory.toLowerCase()} or any
                    of our services, please contact {businessConfig.businessName} directly.
                  </p>
                  <div className="space-y-4">
                    <a
                      href={telHref}
                      className="flex items-center gap-3 text-lg text-gray-900 font-medium hover:text-primary transition-colors"
                    >
                      <Phone className="w-5 h-5 text-gray-400" />
                      {businessConfig.phone}
                    </a>
                    <a
                      href={emailHref()}
                      className="flex items-center gap-3 text-lg text-gray-900 font-medium hover:text-primary transition-colors"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="w-5 h-5 text-gray-400"
                      >
                        <rect width="20" height="16" x="2" y="4" rx="2" />
                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                      </svg>
                      {businessConfig.email}
                    </a>
                  </div>
                </div>
              </div>

              {/* Right Column: Service Areas */}
              {areasConfig.length > 0 && (
                <div>
                  <h2 className="text-3xl font-bold mb-8 uppercase">
                    Proudly Serving
                    <br />
                    These Areas
                  </h2>

                  {integrationsConfig.googleMapsEmbedUrl &&
                    integrationsConfig.googleMapsEmbedUrl !== "YOUR_GOOGLE_MAPS_EMBED_URL" && (
                      <div
                        className="w-full rounded-sm overflow-hidden border border-gray-200 shadow-inner mb-8"
                        style={{ height: "400px" }}
                      >
                        <iframe
                          src={integrationsConfig.googleMapsEmbedUrl}
                          width="100%"
                          height="400"
                          style={{ border: 0 }}
                          allowFullScreen
                          loading="lazy"
                          referrerPolicy="no-referrer-when-downgrade"
                          title={`${businessConfig.businessName} Location`}
                        ></iframe>
                      </div>
                    )}

                  <ul className="grid grid-cols-2 gap-y-3 gap-x-6 list-disc list-inside text-gray-700 font-medium">
                    {areasConfig.map((area) => (
                      <li key={area.slug}>
                        <Link
                          to="/areas/$areaId"
                          params={{ areaId: area.slug }}
                          className="hover:text-primary transition-colors break-words"
                        >
                          {area.city}, {area.state}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
