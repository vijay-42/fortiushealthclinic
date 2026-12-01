import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { treatments } from "@/content/treatments";
import { Icon } from "@/components/ui/icon";
import { Reveal, RevealItem, Stagger } from "@/components/ui/reveal";

const tints = ["bg-cream text-lime-700", "bg-block text-lime-800", "bg-mist text-lime-700"];

/** The few headline treatments shown on the home page; the rest live on /treatments. */
const featured = ["erectile-dysfunction", "premature-ejaculation", "low-testosterone", "male-infertility", "couple-problems"];
const shown = featured.map((slug) => treatments.find((t) => t.slug === slug)).filter((t) => t !== undefined);

/** Compact picture row of the main treatments, shown right after the home banner. */
export function ServicesStrip() {
  return (
    <section className="pt-12 pb-6 lg:pt-14 lg:pb-8">
      <div className="container-x">
        <Reveal className="flex flex-wrap items-end justify-between gap-3">
          <div className="max-w-4xl">
            <h2 className="h-display text-3xl leading-tight sm:text-4xl">Male Sexual Health Services at Fortius Health Clinic – Trusted Sexologist in Bangalore</h2>
            <p className="mt-4 leading-relaxed text-muted sm:text-lg">
              At Fortius Health Clinic, we understand the impact of male sexual health concerns on overall well-being. Our experienced team, including a trusted sexologist in Bangalore, provides personalized care for conditions such as erectile dysfunction, premature ejaculation, and male infertility. As a dedicated sexual health clinic in Bangalore, we focus on comprehensive assessments, holistic care, and tailored solutions. Our goal is to provide effective sexual health treatment in Bangalore, helping you restore confidence, improve sexual wellness, and enhance your quality of life through compassionate, patient-focused care.
            </p>
          </div>
          <Link href="/treatments" className="group inline-flex items-center gap-2 font-semibold text-ink">
            View all <ArrowRight className="size-4 transition group-hover:translate-x-1" />
          </Link>
        </Reveal>

        <Stagger className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
          {shown.map((t, i) => (
            <RevealItem key={t.slug}>
              <Link href={`/treatments/${t.slug}`} className="group block h-full rounded-xl bg-white p-2 shadow-soft ring-1 ring-line transition hover:-translate-y-1 hover:shadow-lift hover:ring-lime-200">
                <span className={`relative grid aspect-[4/3] place-items-center overflow-hidden rounded-lg ${t.image ? "bg-mist" : tints[i % tints.length]}`}>
                  {t.image ? (
                    <Image src={t.image} alt="" fill sizes="(min-width:1024px) 16vw, (min-width:640px) 30vw, 46vw" className="object-cover transition duration-700 group-hover:scale-105" />
                  ) : t.thumb ? (
                    <Image src={t.thumb} alt="" fill sizes="(min-width:1024px) 16vw, (min-width:640px) 30vw, 46vw" className="origin-right scale-[1.45] object-cover object-right transition duration-700 group-hover:scale-[1.52]" />
                  ) : (
                    <Icon name={t.icon} className="size-10 transition duration-500 group-hover:scale-110" />
                  )}
                </span>
                <span className="block px-1 pt-3 pb-2 text-center text-sm leading-snug font-semibold text-ink">{t.name}</span>
              </Link>
            </RevealItem>
          ))}
          <RevealItem>
            <Link href="/treatments" className="group flex h-full flex-col items-center justify-center gap-3 rounded-xl bg-block p-4 text-center text-ink transition hover:-translate-y-1 hover:bg-lime-100">
              <span className="grid size-12 place-items-center rounded-full bg-orange"><ArrowRight className="size-5 transition group-hover:translate-x-0.5" /></span>
              <span className="text-sm font-semibold">View all treatments</span>
            </Link>
          </RevealItem>
        </Stagger>
      </div>
    </section>
  );
}
