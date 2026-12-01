import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { getLatestPosts } from "@/lib/blog";
import { RevealItem, Stagger } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";

export function BlogGrid() {
  const posts = getLatestPosts(3);
  return (
    <section className="py-14 lg:py-16">
      <div className="container-x">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading title="Latest Articles on Men’s Sexual Health & Skin Care" className="max-w-3xl" titleClassName="mt-0 text-3xl leading-tight sm:text-4xl" />
          <Button href="/blog" variant="outline">View all articles <ArrowRight className="size-4" /></Button>
        </div>
        <Stagger className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <RevealItem key={p.slug}>
              <Link href={`/blog/${p.slug}`} className="group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-white shadow-soft transition hover:-translate-y-1 hover:shadow-lift">
                <div className="relative aspect-[1050/550] overflow-hidden">
                  {p.image && <Image src={p.image.src} alt={p.imageAlt} fill sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 90vw" className="object-cover transition duration-700 group-hover:scale-105" />}
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-[0.7rem] font-bold tracking-[0.14em] text-ink uppercase">{p.categories.slice(0, 2).join(" · ")}</p>
                  <h3 className="mt-2 text-xl leading-snug font-bold group-hover:underline">{p.title}</h3>
                  <p className="mt-3 line-clamp-3 text-sm text-muted">{p.excerpt}</p>
                  <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-bold">Read article <ArrowUpRight className="size-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></span>
                </div>
              </Link>
            </RevealItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
