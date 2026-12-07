import ButtonLabel from "@/components/ui/button-label";
import { cn } from "@/lib/utils";
import { Minus, Plus } from "lucide-react";


interface FaqProps {
  className?: string;
}

export default function Faq({ className }: FaqProps) {
  return (
    <section className={cn("workshop-faq", className)} id={"faq"} aria-labelledby={"faq-title"}>
  <div className={"wrap workshop-faq-layout"}>
    <header className={"workshop-faq-heading"}>
      <h2 id={"faq-title"} data-section-heading={""}>Frequently asked questions</h2>
      <a className={"workshop-faq-link"} href={"#register"}><ButtonLabel>View registration</ButtonLabel></a>
    </header>
    <div className={"workshop-faq-items"}>
      <details><summary><ButtonLabel>What should I bring?</ButtonLabel><Plus className="faq-toggle-icon faq-plus" aria-hidden="true" /><Minus className="faq-toggle-icon faq-minus" aria-hidden="true" /></summary><p>Bring three projects you can talk about. Links, screenshots, or a few notes are enough. If you have a rough bio, bring that too.</p></details>
      <details><summary><ButtonLabel>Do I need a portfolio or an active LinkedIn profile?</ButtonLabel><Plus className="faq-toggle-icon faq-plus" aria-hidden="true" /><Minus className="faq-toggle-icon faq-minus" aria-hidden="true" /></summary><p>No. Bring examples from client work, a past job, school, volunteering, or a personal project.</p></details>
      <details><summary><ButtonLabel>What will I leave with?</ButtonLabel><Plus className="faq-toggle-icon faq-plus" aria-hidden="true" /><Minus className="faq-toggle-icon faq-minus" aria-hidden="true" /></summary><p>A one-sentence introduction, a short bio, and a first post drafted from a real project.</p></details>
      <details><summary><ButtonLabel>Is this useful if I’m changing careers?</ButtonLabel><Plus className="faq-toggle-icon faq-plus" aria-hidden="true" /><Minus className="faq-toggle-icon faq-minus" aria-hidden="true" /></summary><p>Yes. Use past projects to show which skills carry over and write an introduction for the work you want next.</p></details>
      <details><summary><ButtonLabel>Do I have to post anything during the workshop?</ButtonLabel><Plus className="faq-toggle-icon faq-plus" aria-hidden="true" /><Minus className="faq-toggle-icon faq-minus" aria-hidden="true" /></summary><p>No. You’ll draft a post during the session and decide when or whether to share it.</p></details>
      <details><summary><ButtonLabel>When and where is the workshop?</ButtonLabel><Plus className="faq-toggle-icon faq-plus" aria-hidden="true" /><Minus className="faq-toggle-icon faq-minus" aria-hidden="true" /></summary><p>Saturday, January 23, 2027, from 10:00 a.m. to 1:00 p.m. EST. The proposed venue is The Yard Greenpoint in Brooklyn.</p></details>
      <details><summary><ButtonLabel>How much does it cost, and can I book now?</ButtonLabel><Plus className="faq-toggle-icon faq-plus" aria-hidden="true" /><Minus className="faq-toggle-icon faq-minus" aria-hidden="true" /></summary><p>The ticket is $79 USD per person. The form is currently a preview. Registration opens once the event details are confirmed.</p></details>
    </div>
  </div>
</section>
  );
}
