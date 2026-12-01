import type { Faq } from "@/content/site";
import { FaqList } from "@/components/ui/faq";
import { Reveal } from "@/components/ui/reveal";
import { JsonLd } from "@/components/ui/json-ld";

/** Home page FAQs, shown in two columns just above the footer (the enquiry form lives in the footer). */
export function FaqEnquiry({ faqs }: { faqs: Faq[] }) {
  return (
    <section id="faqs" className="bg-white py-14 lg:py-16">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
      <div className="container-x">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="h-display text-4xl leading-[1.05] sm:text-5xl">Frequently Asked <span className="text-accent">Questions</span></h2>
        </Reveal>
        <Reveal delay={0.1} className="mt-10"><FaqList faqs={faqs} grid /></Reveal>
      </div>
    </section>
  );
}
