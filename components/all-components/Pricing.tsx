import ButtonLabel from "@/components/ui/button-label";
import { cn } from "@/lib/utils";


interface PricingProps {
  className?: string;
}

export default function Pricing({ className }: PricingProps) {
  return (
    <section className={cn("workshop-pricing", className)} id={"pricing"} aria-labelledby={"pricing-title"}>
  <div className={"wrap pricing-layout"}>
    <header className={"pricing-intro"}>
      <p className={"pricing-label"}>Pricing</p>
      <h2 id={"pricing-title"} data-section-heading={""}>One ticket. Three hours of guided practice.</h2>
    </header>
    <div className={"pricing-cards"}>
      <article className={"pricing-ticket"}>
        <header><h3>3 projects</h3><p>What to bring</p></header>
        <ul>
          <li>Examples you can talk about</li>
          <li>Links, screenshots or notes</li>
          <li>Your current bio, if you have one</li>
        </ul>
        <a href={"#faq"}><ButtonLabel>See what to bring</ButtonLabel></a>
      </article>
      <article className={"pricing-ticket pricing-ticket-featured"}>
        <header><h3>$79</h3><p>Workshop ticket · USD per person</p></header>
        <ul>
          <li>Three hours of guided exercises</li>
          <li>Saturday, January 23, 2027</li>
          <li>10:00 a.m. to 1:00 p.m. EST</li>
          <li>In person in Brooklyn, NY</li>
        </ul>
        <a href={"#register"}><ButtonLabel>View registration</ButtonLabel></a>
      </article>
      <article className={"pricing-ticket"}>
        <header><h3>3 drafts</h3><p>What you’ll take home</p></header>
        <ul>
          <li>A one-sentence introduction</li>
          <li>A short bio for LinkedIn or your portfolio</li>
          <li>A first post based on a real project</li>
        </ul>
        <a href={"#practice"}><ButtonLabel>Explore the exercises</ButtonLabel></a>
      </article>
    </div>
  </div>
</section>
  );
}
