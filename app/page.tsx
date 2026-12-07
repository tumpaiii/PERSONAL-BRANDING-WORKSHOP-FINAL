import {
  Hero, Workshop, Exercises, Audience, Speakers, Pricing, Examples,
  FieldNotes, Faq, RegistrationFinale,
} from "@/components/all-components";
import WorkshopMotion from "@/components/all-components/WorkshopMotion";

export default function Page() {
  return (
    <>
      <Hero />
      <Workshop />
      <Exercises />
      <Audience />
      <Speakers />
      <Pricing />
      <div className="notes-sequence">
      <Examples />
      <FieldNotes />
      </div>
      <Faq />
      <RegistrationFinale />
      <WorkshopMotion />
    </>
  );
}
