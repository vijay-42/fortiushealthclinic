import { ArrowRight, Award, GraduationCap, UserRound } from "lucide-react";
import Image from "next/image";
import { doctor, team } from "@/content/site";
import { Reveal, RevealItem, Stagger } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";

export function DoctorSpotlight({ showTeam = true }: { showTeam?: boolean }) {
  return (
    <section className="pt-10 pb-16 lg:pt-12 lg:pb-20">
      <div className="container-x">
        <SectionHeading align="center" title={<>Consult an Experienced Sexologist in Bangalore <span className="text-accent">for Sexual Wellness</span></>} titleClassName="mt-0! lg:text-[2.1rem]! xl:text-[2.35rem]! lg:leading-[1.15]! xl:whitespace-nowrap" className="mb-10 max-w-none lg:mb-12" />
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <Reveal className="relative mx-auto w-full max-w-[32rem]">
            <span aria-hidden className="absolute -top-5 -left-5 hidden size-40 rounded-xl bg-lime-100 lg:block" />
            <span aria-hidden className="absolute -right-5 -bottom-5 hidden size-40 rounded-xl bg-orange/20 lg:block" />
            <div className="relative flex aspect-square flex-col items-center justify-center rounded-xl bg-lime-50 p-8 ring-1 ring-lime-100">
              <div className="relative aspect-square w-[72%] rounded-full bg-white p-2 shadow-lift">
                <Image src={doctor.image} alt={`${doctor.name}, ${doctor.role}`} fill sizes="(min-width:1024px) 360px, 70vw" className="rounded-full object-cover p-2" />
                <span className="absolute right-[6%] bottom-[6%] grid size-14 place-items-center rounded-full border-4 border-white bg-orange text-white shadow-soft"><Award className="size-6" /></span>
              </div>
              <div className="mt-6 text-center">
                <p className="h-display text-2xl">{doctor.name}</p>
                <p className="mt-1 font-semibold text-ink">{doctor.role}</p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <span className="eyebrow">About the Doctor</span>
            <h3 className="h-display mt-5 text-5xl leading-none sm:text-6xl">{doctor.name}</h3>
            <p className="mt-4 inline-flex items-center gap-2 rounded-md bg-mist px-4 py-2 text-sm font-bold text-ink-soft"><GraduationCap className="size-4 text-lime-700" /> {doctor.credentials}</p>
            <p className="mt-6 text-lg leading-relaxed text-muted">{doctor.bio}</p>
            <div className="mt-8"><Button href="/doctors" variant="dark">More about Dr. Jameel <ArrowRight className="size-4" /></Button></div>
          </Reveal>
        </div>

        {showTeam && (
          <div className="mt-28">
            <Reveal className="grid gap-4 lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-14">
              <div>
                <span className="eyebrow">Our team</span>
                <h3 className="h-display mt-4 text-3xl leading-[1.1] sm:text-4xl lg:text-[2.75rem]">Meet Our Experienced <span className="text-accent">Sexologist Doctors in Bangalore</span></h3>
              </div>
              <p className="leading-relaxed text-muted lg:pb-1.5">Meet our dedicated team of sexual health specialists committed to providing confidential consultations, personalised treatment and comprehensive sexual healthcare.</p>
            </Reveal>
            <Stagger className="mt-10 grid gap-5 sm:grid-cols-3">
              {team.map((m) => (
                <RevealItem key={m.name}>
                  <div className="group overflow-hidden rounded-xl border border-line bg-white">
                    <div className="relative aspect-[4/3.4] overflow-hidden bg-cream">
                      {m.image ? (
                        <Image src={m.image} alt={m.name} fill sizes="(min-width:640px) 30vw, 90vw" className="object-cover transition duration-700 group-hover:scale-105" />
                      ) : (
                        <div className="grid size-full place-items-center"><UserRound className="size-24 text-lime-700/40" strokeWidth={1.2} /></div>
                      )}
                    </div>
                    <div className="p-6">
                      <p className="text-xl font-bold">{m.name}</p>
                      <p className="text-muted">{m.role}</p>
                    </div>
                  </div>
                </RevealItem>
              ))}
            </Stagger>
          </div>
        )}
      </div>
    </section>
  );
}
