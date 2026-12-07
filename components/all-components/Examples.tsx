import { cn } from "@/lib/utils";
import example_career_webp from "@/assets/images/example-career.webp";
import example_designer_webp from "@/assets/images/example-designer.webp";
import example_photographer_webp from "@/assets/images/example-photographer.webp";

interface ExamplesProps {
  className?: string;
}

export default function Examples({ className }: ExamplesProps) {
  return (
    <section className={cn("example-stories", className)} id={"examples"} aria-labelledby={"examples-title"}>
  <div className={"wrap"}>
    <header className={"example-stories-heading"}>
      <p>Sample workshop outcomes</p>
      <h2 id={"examples-title"} data-section-heading={""}>What a clearer introduction sounds like</h2>
    </header>
    <div className={"example-stories-track"} tabIndex={0} aria-label={"Sample introductions"}>
      <article className={"example-story"}>
        <img src={example_designer_webp.src} alt={"Known symbol"} loading={"lazy"} />
        <div><h3>Freelance designer</h3><p>“I design onboarding for small software teams so new customers can get started without a call.”</p><span>One-sentence introduction</span></div>
      </article>
      <article className={"example-story"}>
        <img src={example_photographer_webp.src} alt={"Known symbol"} loading={"lazy"} />
        <div><h3>Independent photographer</h3><p>“I photograph makers at work, giving small brands images that show how their products are made.”</p><span>Short bio opening</span></div>
      </article>
      <article className={"example-story"}>
        <img src={example_career_webp.src} alt={"Known symbol"} loading={"lazy"} />
        <div><h3>Career changer</h3><p>“I bring what I learned running live events to product operations, where clear handoffs matter just as much.”</p><span>Career transition introduction</span></div>
      </article>
    </div>
  </div>
</section>
  );
}
