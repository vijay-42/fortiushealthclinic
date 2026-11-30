import { homeFaqs } from "@/content/site";
import { Hero } from "@/components/sections/hero";
import { AboutIntro } from "@/components/sections/about-intro";
import { ServicesGrid } from "@/components/sections/services-grid";
import { CareFinder } from "@/components/sections/care-finder";
import { ConditionsTabs } from "@/components/sections/conditions-tabs";
import { Accolades } from "@/components/sections/accolades";
import { PatientServices } from "@/components/sections/patient-services";
import { DoctorSpotlight } from "@/components/sections/doctor-spotlight";
import { ServicesStrip } from "@/components/sections/services-strip";
import { TestimonialsMarquee } from "@/components/sections/testimonials-marquee";
import { BlogGrid } from "@/components/sections/blog-grid";
import { FaqEnquiry } from "@/components/sections/faq-enquiry";
import { Branches } from "@/components/sections/branches";
import { CareJourney } from "@/components/sections/care-journey";
import { ClinicTour } from "@/components/sections/clinic-tour";
import { ScrollStory } from "@/components/sections/scroll-story";

export default function Home() {
  return (
    <>
      <Hero />
      <ServicesStrip />
      <AboutIntro />
      <ScrollStory />
      <ServicesGrid />
      <Accolades />
      <CareFinder />
      <ConditionsTabs />
      <CareJourney />
      <PatientServices />
      <ClinicTour />
      <DoctorSpotlight />
      <TestimonialsMarquee />
      <BlogGrid />
      <FaqEnquiry faqs={homeFaqs} />
      <Branches />
    </>
  );
}
