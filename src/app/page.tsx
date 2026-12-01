import { homeFaqs } from "@/content/site";
import { Hero } from "@/components/sections/hero";
import { AboutIntro } from "@/components/sections/about-intro";
import { WhyChooseUs } from "@/components/sections/why-choose-us";
import { CareFinder } from "@/components/sections/care-finder";
import { ConditionsTabs } from "@/components/sections/conditions-tabs";
import { Accolades } from "@/components/sections/accolades";
import { DoctorSpotlight } from "@/components/sections/doctor-spotlight";
import { ServicesStrip } from "@/components/sections/services-strip";
import { TestimonialsMarquee } from "@/components/sections/testimonials-marquee";
import { BlogGrid } from "@/components/sections/blog-grid";
import { FaqEnquiry } from "@/components/sections/faq-enquiry";
import { Branches } from "@/components/sections/branches";

export default function Home() {
  return (
    <>
      <Hero />
      <ServicesStrip />
      <AboutIntro />
      <WhyChooseUs />
      <Accolades />
      <CareFinder />
      <ConditionsTabs />
      <DoctorSpotlight />
      <TestimonialsMarquee />
      <BlogGrid />
      <Branches />
      <FaqEnquiry faqs={homeFaqs} />
    </>
  );
}
