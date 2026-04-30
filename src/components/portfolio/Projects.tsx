import { Github, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";

type Project = {
  title: string;
  description: string;
  tags: string[];
  demo: string;
  github: string;
  gradient: string;
};

const projects: Project[] = [
  {
    title: "Secure Network Slicing PoC for 5G",
    description:
      "First-of-its-kind RAN + Core network slicing demo using Intel SGX trusted execution and remote attestation, delivered for a federal customer.",
    tags: ["5G", "SGX/TEE", "Security", "Networking"],
    demo: "#",
    github: "https://github.com/srikathyayani-s",
    gradient: "from-teal-500/30 to-cyan-500/10",
  },
  {
    title: "LLMs for Wireless Protocol Security",
    description:
      "Applied LLMs to detect security gaps in wireless protocols — findings influenced global standards bodies and 6G research direction.",
    tags: ["LLMs", "Security", "Standards"],
    demo: "#",
    github: "https://github.com/srikathyayani-s",
    gradient: "from-indigo-500/30 to-blue-500/10",
  },
  {
    title: "Disease Identification with Deep Learning",
    description:
      "Image-based disease classification using deep neural networks, with a focus on robustness, interpretability, and deployment on edge devices.",
    tags: ["Deep Learning", "Computer Vision", "Python"],
    demo: "#",
    github: "https://github.com/srikathyayani-s",
    gradient: "from-emerald-500/30 to-teal-500/10",
  },
  {
    title: "Distributed Compute Orchestration",
    description:
      "Edge orchestration showing 2× compute throughput on congested highways and ~6× faster microservice delivery vs cloud for IoT networks.",
    tags: ["Edge Computing", "Orchestration", "IoT"],
    demo: "#",
    github: "https://github.com/srikathyayani-s",
    gradient: "from-amber-500/30 to-orange-500/10",
  },
];

export const Projects = () => {
  return (
    <section id="projects" className="py-20 md:py-28 bg-secondary/40 scroll-mt-20">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mb-12">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary mb-4">
            Selected work
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Projects & programs
          </h2>
          <p className="text-muted-foreground text-lg">
            A snapshot of research-to-product programs across AI, wireless, and
            secure edge systems.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          {projects.map((p) => (
            <article
              key={p.title}
              className="group relative bg-card border border-border rounded-2xl overflow-hidden shadow-card hover:shadow-glow hover:-translate-y-1 transition-smooth"
            >
              <div
                className={`aspect-[16/9] bg-gradient-to-br ${p.gradient} relative overflow-hidden`}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-display font-bold text-5xl text-foreground/20 group-hover:scale-110 transition-smooth">
                    {p.title.split(" ").slice(0, 2).map((w) => w[0]).join("")}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-display font-bold text-xl mb-2">
                  {p.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  {p.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-5">
                  {p.tags.map((t) => (
                    <Badge key={t} variant="secondary" className="font-normal">
                      {t}
                    </Badge>
                  ))}
                </div>
                <div className="flex gap-4 text-sm">
                  <a
                    href={p.demo}
                    className="inline-flex items-center gap-1.5 font-medium text-primary hover:underline"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Live Demo
                  </a>
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-foreground hover:text-primary transition-smooth"
                  >
                    <Github className="h-3.5 w-3.5" />
                    GitHub
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
