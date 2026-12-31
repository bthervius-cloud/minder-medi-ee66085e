import { HeroMedia } from "@/components/HeroMedia";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import type { ServiceConfig } from "@/config/services";
import { businessConfig } from "@/config/business";
import { phoneHref } from "@/lib/contact";
import { CheckCircle2, Phone } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const telHref = phoneHref();

const ServiceTemplate = ({ service }: { service: ServiceConfig }) => {
  return (
    <>
      <div className="flex flex-col min-h-screen">
        {/* Hero Section */}
        <section className="relative py-24 bg-[#1a1a1a] overflow-hidden">
          <HeroMedia imageUrl={service.heroImageUrl || service.imageUrl} className="opacity-40" />
          {(service.heroImageUrl || service.imageUrl !== "/placeholder.svg") && (
            <div className="absolute inset-0 bg-linear-to-r from-black/80 to-black/40" />
          )}
          <div className="container relative z-10 mx-auto px-4">
            <div className="max-w-3xl">
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight md:leading-none">
                {service.heroTitle || service.name}
              </h1>
              <p className="text-xl text-gray-200 mb-10 leading-relaxed max-w-2xl">
                {service.heroDescription || service.shortDescription}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  asChild
                  size="lg"
                  className="bg-primary hover:opacity-90 text-white font-semibold px-8 py-6 rounded-sm"
                >
                  <Link to="/get-free-quote">Get Free Quote</Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="bg-white/10 hover:bg-white/20 text-white border-white/20 font-semibold px-8 py-6 rounded-sm backdrop-blur-sm"
                >
                  <a href={telHref}>{businessConfig.phone}</a>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Intro Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 leading-tight md:leading-[2.5rem]">
                  Professional {service.name} Designed for Your Property
                </h2>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                  {service.shortDescription}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                  {service.features?.map((feature, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-primary mt-1 shrink-0" />
                      <span className="text-gray-700 font-medium">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative">
                <div className="aspect-[4/3] rounded-sm overflow-hidden shadow-2xl bg-gray-100 flex items-center justify-center">
                  {service.imageUrl && service.imageUrl !== "/placeholder.svg" ? (
                    <img
                      src={service.imageUrl}
                      alt={service.imageAlt || service.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <p className="text-gray-400 text-sm uppercase tracking-widest">
                      {service.name} Image Placeholder
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Process Section */}
        {service.processSteps && service.processSteps.length > 0 && (
          <section className="py-20 bg-gray-50">
            <div className="container mx-auto px-4">
              <div className="text-center mb-16 max-w-3xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                  Our {service.name} Process
                </h2>
                <p className="text-gray-600 text-lg">
                  A structured approach to ensure your project is completed with precision and care.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {service.processSteps.map((step, i) => (
                  <div
                    key={i}
                    className="bg-white p-8 rounded-sm shadow-sm border border-gray-100 relative group hover:border-primary/20 transition-all"
                  >
                    <div className="text-4xl font-bold text-gray-100 absolute top-4 right-6 group-hover:text-primary/5 transition-colors">
                      0{i + 1}
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4 relative z-10">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed relative z-10">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* FAQ Section */}
        {service.faqs && service.faqs.length > 0 && (
          <section className="py-20 bg-white">
            <div className="container mx-auto px-4 max-w-4xl">
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                  Common Questions
                </h2>
                <p className="text-gray-600">
                  Everything you need to know about our {service.name.toLowerCase()} services.
                </p>
              </div>
              <Accordion type="single" collapsible className="w-full">
                {service.faqs.map((faq, i) => (
                  <AccordionItem key={i} value={`item-${i}`} className="border-b border-gray-200">
                    <AccordionTrigger className="text-left font-bold text-gray-900 py-6 hover:text-primary hover:no-underline">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-600 pb-6 leading-relaxed">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </section>
        )}

        {/* CTA Section */}
        <section className="py-20 bg-primary text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-5xl font-bold mb-8">
              Ready to Start Your {service.name} Project?
            </h2>
            <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto">
              Contact our team today to discuss your vision and request a free, no-obligation quote.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                asChild
                size="lg"
                className="bg-white text-primary hover:bg-gray-100 font-bold px-10 py-7 text-lg rounded-sm w-full sm:w-auto"
              >
                <Link to="/get-free-quote">Request Free Quote</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-2 border-white text-white hover:bg-white/10 font-bold px-10 py-7 text-lg rounded-sm w-full sm:w-auto"
              >
                <a href={telHref} className="flex items-center gap-2">
                  <Phone className="w-5 h-5" /> {businessConfig.phone}
                </a>
              </Button>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default ServiceTemplate;
