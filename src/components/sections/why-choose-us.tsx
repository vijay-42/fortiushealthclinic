import { Award, HeartHandshake, Lock } from "lucide-react";
import Image from "next/image";
import { doctor } from "@/content/site";
import { RevealItem, Stagger } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

const reasons = [
  {
    icon: Lock, kicker: "01 · Privacy", title: "Completely confidential",
    text: "Private consultation rooms, a discreet front desk and secure records. What you share stays between you and your doctor.",
    image: "/images/gallery/interior-3.jpg", alt: "Private corridor to the consultation rooms",
  },
  {
    icon: Award, kicker: "02 · Expertise", title: "Led by an award-winning expert",
    text: `${doctor.name} brings 13+ years of focused experience in men’s sexual health, recognised with national and international awards.`,
    image: doctor.awardImage, alt: `${doctor.name} receiving an award`,
  },
  {
    icon: HeartHandshake, kicker: "03 · Personal care", title: "A plan made only for you",
    text: "After a careful assessment, your treatment is shaped around your health, your goals and your pace, with our team beside you at every follow-up.",
    image: "/images/team/reception-team.png", alt: "The Fortius care team",
  },
];

/** Three reasons to choose Fortius, shown as a row of cards. */
export function WhyChooseUs() {
  return (
    <section className="py-14 lg:py-16">
      <div className="container-x">
        <SectionHeading eyebrow="Why choose us" title={<>Why men choose <span className="text-accent">Fortius</span></>} />
        <Stagger className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map(({ icon: I, ...r }) => (
            <RevealItem key={r.title}>
              <div className="flex h-full flex-col overflow-hidden rounded-xl border border-line bg-white shadow-soft">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image src={r.image} alt={r.alt} fill sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 90vw" className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="grid size-11 place-items-center rounded-lg bg-lime-50 text-lime-700"><I className="size-5" /></span>
                  <p className="mt-4 text-[0.7rem] font-bold tracking-[0.14em] text-ink uppercase">{r.kicker}</p>
                  <h3 className="mt-2 text-xl leading-snug font-bold">{r.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{r.text}</p>
                </div>
              </div>
            </RevealItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
