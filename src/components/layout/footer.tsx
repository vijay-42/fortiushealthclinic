import { Mail, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";
import { treatments } from "@/content/treatments";
import { SocialIcon } from "@/components/ui/social-icon";
import { EnquiryForm } from "@/components/interactive/enquiry-form";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-white text-ink">

      <div className="container-x relative grid gap-12 py-14 lg:grid-cols-[1.45fr_1fr] lg:gap-16">
      <div className="grid content-start gap-10 sm:grid-cols-3">
        <div className="sm:col-span-3">
          <div className="flex flex-wrap items-center justify-between gap-5">
            <Image src="/images/brand/logo.png" alt="Fortius Health Clinic" width={176} height={82} className="h-14 w-auto" />
            <div className="flex gap-2">
              {site.socials.map((s) => (
                <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name} className="grid size-10 place-items-center rounded-full bg-block transition hover:-translate-y-0.5 hover:bg-lime hover:text-white">
                  <SocialIcon name={s.name} className="size-4" />
                </a>
              ))}
            </div>
          </div>
          <p className="mt-6 text-sm leading-relaxed text-muted">{site.footerBlurb}</p>
        </div>

        <div>
          <h3 className="text-xs font-bold tracking-[0.14em] text-ink uppercase">Site Map</h3>
          <ul className="mt-5 grid gap-2.5 text-sm text-ink-soft">
            {[["Home", "/"], ["About Us", "/about"], ["Our Doctors", "/doctors"], ["Treatments", "/treatments"], ["Gallery", "/gallery"], ["Awards", "/awards"], ["Testimonials", "/testimonials"], ["Contact", "/contact"]].map(([l, h]) => (
              <li key={h}><Link href={h} className="transition hover:underline">{l}</Link></li>
            ))}
            <li><Link href="/blog" className="transition hover:underline">Blog</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-bold tracking-[0.14em] text-ink uppercase">Services</h3>
          <ul className="mt-5 grid gap-2.5 text-sm text-ink-soft">
            {treatments.filter((t) => ["erectile-dysfunction", "infertility-azoospermia", "couple-problems", "male-infertility", "sperm-count", "sperm-motility", "premature-ejaculation"].includes(t.slug)).map((t) => (
              <li key={t.slug}><Link href={`/treatments/${t.slug}`} className="transition hover:underline">{t.name}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-bold tracking-[0.14em] text-ink uppercase">Connect with us</h3>
          <ul className="mt-5 grid gap-5 text-sm text-ink-soft">
            {site.branches.map((b) => (
              <li key={b.id} className="flex gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-lime-700" />
                <span><strong className="block text-ink">{b.name}</strong>{b.address}<a href={`tel:${b.phone.tel}`} className="mt-1 block text-ink transition hover:underline">{b.phone.display}</a></span>
              </li>
            ))}
            <li className="flex gap-3">
              <Mail className="mt-0.5 size-4 shrink-0 text-lime-700" />
              <span className="grid">{site.emails.map((e) => <a key={e} href={`mailto:${e}`} className="transition hover:underline">{e}</a>)}</span>
            </li>
          </ul>
        </div>
      </div>

        <div id="enquiry" className="scroll-mt-28 self-start rounded-xl border border-line bg-white p-6 shadow-soft sm:p-8">
          <p className="text-xs font-bold tracking-[0.14em] text-ink uppercase">Enquiry form</p>
          <h2 className="h-display mt-1 text-2xl sm:text-3xl">Ready to get started with Fortius</h2>
          <div className="mt-6"><EnquiryForm source="footer-enquiry" /></div>
        </div>
      </div>

      <div className="relative border-t border-ink/10">
        <div className="container-x flex flex-col gap-4 py-6 pb-28 text-xs text-muted md:flex-row md:items-center md:justify-between lg:pb-6">
          <p>Copyright © {new Date().getFullYear()} {site.name} | All Rights Reserved</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {[["Terms & Conditions", "/terms-and-conditions"], ["Privacy Policy", "/privacy-policy"], ["Cancellation & Refund Policy", "/cancellation-and-refund-policy"], ["Shipping & Delivery Policy", "/shipping-and-delivery-policy"]].map(([l, h]) => (
              <li key={h}><Link href={h} className="transition hover:text-ink">{l}</Link></li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
