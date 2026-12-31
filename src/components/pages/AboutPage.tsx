import { businessConfig } from "@/config/business";
import { Link } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";

export default function AboutPage() {
  return (
    <>
      <div className="flex flex-col min-h-screen">
        {/* Hero Section */}
        <section className="relative py-24 md:py-32 bg-[#1a1a1a] flex items-center justify-center overflow-hidden pt-[120px]">
          <div className="absolute inset-0 bg-black/60 z-10" />
          <div className="container relative z-20 mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              About {businessConfig.businessName}
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto">
              Providing reliable {businessConfig.primaryServiceCategory.toLowerCase()} services to{" "}
              {businessConfig.city} and the surrounding areas since {businessConfig.establishedYear}
              .
            </p>
          </div>
        </section>

        {/* Company Overview */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-8 text-gray-900">
                Built on Quality and Trust
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                At {businessConfig.businessName}, we believe that great results come from hard work,
                attention to detail, and a commitment to doing things right the first time. We
                specialize in {businessConfig.primaryServiceCategory.toLowerCase()} and are proud to
                serve the {businessConfig.city}, {businessConfig.state} community.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Since {businessConfig.establishedYear}, our goal has been simple: to provide our
                customers with exceptional service, clear communication, and lasting value on every
                project. Whether it's a small repair or a major installation, we bring the same
                level of dedication and professionalism to every job.
              </p>
            </div>
          </div>
        </section>

        {/* Values / Why Choose Us */}
        <section className="py-24 bg-gray-50 border-t border-gray-100">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Why Choose Us?</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                We know you have choices when it comes to{" "}
                {businessConfig.primaryServiceCategory.toLowerCase()}. Here is what sets us apart.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              <div className="bg-white p-8 rounded-sm shadow-sm border border-gray-100">
                <div className="bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle2 className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-4 text-gray-900">Local Experience</h3>
                <p className="text-gray-600 leading-relaxed">
                  As a local business in {businessConfig.city}, we understand the unique needs of
                  properties in our area and tailor our solutions accordingly.
                </p>
              </div>

              <div className="bg-white p-8 rounded-sm shadow-sm border border-gray-100">
                <div className="bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle2 className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-4 text-gray-900">Quality Craftsmanship</h3>
                <p className="text-gray-600 leading-relaxed">
                  We don't cut corners. We use quality materials and proven techniques to ensure our
                  work stands the test of time.
                </p>
              </div>

              <div className="bg-white p-8 rounded-sm shadow-sm border border-gray-100">
                <div className="bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle2 className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-4 text-gray-900">Clear Communication</h3>
                <p className="text-gray-600 leading-relaxed">
                  From the initial quote to project completion, we keep you informed every step of
                  the way so there are no surprises.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-primary text-white text-center">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Start Your Project?</h2>
            <p className="text-xl text-primary-foreground/80 mb-10 max-w-2xl mx-auto">
              Contact {businessConfig.businessName} today to discuss your{" "}
              {businessConfig.primaryServiceCategory.toLowerCase()} needs and get a free quote.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link
                to="/get-free-quote"
                className="bg-white text-primary hover:bg-gray-100 font-bold py-4 px-8 rounded-sm transition-colors text-lg"
              >
                Get a Free Quote
              </Link>
              <Link
                to="/contact"
                className="bg-transparent border-2 border-white text-white hover:bg-white/10 font-bold py-4 px-8 rounded-sm transition-colors text-lg"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
