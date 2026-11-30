import { ArrowRight } from "lucide-react";
import { testimonials } from "@/content/site";
import { Marquee } from "@/components/ui/marquee";
import { SectionHeading } from "@/components/ui/section-heading";
import { TestimonialCard } from "@/components/ui/testimonial-card";
import { Button } from "@/components/ui/button";

export function TestimonialsMarquee() {
  return (
    <section className="relative overflow-hidden bg-white py-16 text-ink lg:py-20">
      <div className="container-x relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
        <SectionHeading eyebrow="Testimonial" title={<>What patients say <span className="text-accent">about Fortius</span></>} className="max-w-none" titleClassName="lg:whitespace-nowrap" />
        <Button href="/testimonials" variant="light">Read all stories <ArrowRight className="size-4" /></Button>
      </div>
      <div className="relative mt-10">
        <Marquee duration={120}>
          {testimonials.map((t) => <TestimonialCard key={t.name} t={t} className="w-[22rem] shrink-0 sm:w-[26rem]" />)}
        </Marquee>
      </div>
    </section>
  );
}
