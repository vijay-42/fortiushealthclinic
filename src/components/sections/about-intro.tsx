import { ArrowRight, Quote } from "lucide-react";
import Image from "next/image";
import { about, doctor, site } from "@/content/site";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { ImageReveal } from "@/components/ui/fx";

export function AboutIntro() {
  return (
    <section className="relative pt-12 pb-14 lg:pt-16 lg:pb-16">
      <div className="container-x grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <Reveal className="relative">
          <ImageReveal className="relative aspect-[5/4] rounded-xl">
            <Image src={doctor.awardImage} alt="Dr. Mujahid Jameel receiving the Pride of Nation award" fill sizes="(min-width:1024px) 45vw, 90vw" className="object-cover object-[50%_25%]" />
          </ImageReveal>
          <div className="mt-4 rounded-xl bg-block p-5 text-ink sm:p-6">
            <Quote className="size-6 text-lime-700" />
            <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-soft">{about.quote}</p>
            <p className="h-display mt-2 text-lg text-ink">{doctor.name}</p>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <span className="eyebrow">About Us</span>
            <h2 className="h-display mt-5 text-4xl leading-[1.08] sm:text-5xl">
              Restoring Men’s Sexual Health, <span className="text-accent">Vitality &amp; Confidence</span>
            </h2>
            <p className="mt-4 text-lg font-semibold text-ink">Trusted Care at a Leading Sexual Health Clinic in Bangalore</p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 leading-relaxed text-muted sm:text-[1.05rem]">
              At Fortius Health Clinic, we provide confidential, result-oriented care for men’s sexual health, vitality, and dermatological wellness. Recognized as a premier men’s sexual problems clinic and a trusted sexologist in Bangalore, our specialists focus on identifying the root cause of every concern rather than offering temporary fixes.
            </p>
            <p className="mt-4 leading-relaxed text-muted sm:text-[1.05rem]">
              Whether you are seeking advanced sexual health treatment in Bangalore or targeted herbal and clinical care for sexual debility and skin conditions, we design personalized recovery plans tailored to your body and lifestyle. At Fortius Health Clinic, privacy, medical ethics, and lasting wellness come first.
            </p>
          </Reveal>
          <Reveal delay={0.3} className="mt-8">
            <Button href="/about" variant="dark">Know More about {site.name.split(" ")[0]} <ArrowRight className="size-4 transition group-hover:translate-x-1" /></Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
