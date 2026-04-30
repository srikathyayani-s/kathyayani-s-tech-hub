import { useState } from "react";
import { Github, Linkedin, Mail, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "@/hooks/use-toast";

const socials = [
  {
    label: "GitHub",
    href: "https://github.com/srikathyayani-s?tab=repositories",
    icon: Github,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/kathyayani-srikanteswara-ph-d-a11b119/",
    icon: Linkedin,
  },
  {
    label: "Email",
    href: "mailto:srikathyayani.srikanteswara@gmail.com",
    icon: Mail,
  },
];

export const Contact = () => {
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      (e.target as HTMLFormElement).reset();
      toast({
        title: "Message sent",
        description: "Thanks for reaching out — I'll get back to you soon.",
      });
    }, 700);
  };

  return (
    <section id="contact" className="py-20 md:py-28 scroll-mt-20">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mx-auto text-center mb-12">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary mb-4">
            Contact
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Let's build something meaningful.
          </h2>
          <p className="text-muted-foreground text-lg">
            Open to advisory, leadership, and collaboration opportunities in
            AI/ML and connected systems.
          </p>
        </div>

        <form
          onSubmit={onSubmit}
          className="max-w-2xl mx-auto bg-card border border-border rounded-2xl p-6 md:p-8 shadow-card space-y-5"
        >
          <div className="grid sm:grid-cols-2 gap-5">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input id="name" name="name" required placeholder="Your name" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                required
                placeholder="you@example.com"
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="message">Message</Label>
            <Textarea
              id="message"
              name="message"
              required
              rows={5}
              placeholder="Tell me a bit about what you're working on…"
            />
          </div>
          <Button
            type="submit"
            size="lg"
            disabled={submitting}
            className="w-full sm:w-auto"
          >
            <Send className="mr-2 h-4 w-4" />
            {submitting ? "Sending…" : "Send Message"}
          </Button>
        </form>

        <div className="flex justify-center gap-3 mt-10">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="w-11 h-11 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary hover:-translate-y-0.5 transition-smooth"
            >
              <s.icon className="h-5 w-5" />
            </a>
          ))}
        </div>

        <footer className="text-center text-sm text-muted-foreground mt-16">
          © {new Date().getFullYear()} Kathyayani Srikanteswara. All rights reserved.
        </footer>
      </div>
    </section>
  );
};
