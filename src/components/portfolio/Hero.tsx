import headshot from "@/assets/headshot.jpg";
import { Button } from "@/components/ui/button";
import { ArrowRight, Download } from "lucide-react";

export const Hero = () => {
  return (
    <section
      id="top"
      className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-hero pointer-events-none" />
      <div className="container mx-auto px-6 relative">
        <div className="grid md:grid-cols-[1fr_auto] gap-12 md:gap-16 items-center">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-primary mb-4 animate-fade-in">
              Ph.D. · 20+ years · 80+ patents
            </p>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.05] mb-6 animate-fade-in-up">
              Kathyayani
              <br />
              Srikanteswara
            </h1>
            <p
              className="text-xl md:text-2xl text-muted-foreground font-medium mb-4 animate-fade-in-up"
              style={{ animationDelay: "120ms" }}
            >
              Technology Leader from Research to Products
            </p>
            <p
              className="text-base md:text-lg text-muted-foreground mb-8 max-w-xl animate-fade-in-up"
              style={{ animationDelay: "200ms" }}
            >
              Bridging AI/ML, wireless, and security — turning ambitious research
              into shipped products and industry-shaping standards.
            </p>
            <div
              className="flex flex-wrap gap-3 animate-fade-in-up"
              style={{ animationDelay: "300ms" }}
            >
              <Button asChild size="lg" className="group">
                <a href="#projects">
                  View Projects
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href="#contact">
                  <Download className="mr-2 h-4 w-4" />
                  Get in touch
                </a>
              </Button>
            </div>
          </div>

          <div className="justify-self-center md:justify-self-end animate-scale-in" style={{ animationDelay: "150ms" }}>
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-accent opacity-20 blur-2xl rounded-full" />
              <img
                src={headshot}
                alt="Portrait of Kathyayani Srikanteswara"
                width={320}
                height={320}
                className="relative w-56 h-56 md:w-72 md:h-72 rounded-3xl object-cover shadow-glow border border-border"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
