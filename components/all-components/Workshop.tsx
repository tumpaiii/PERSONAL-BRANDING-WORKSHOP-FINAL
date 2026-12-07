import ButtonLabel from "@/components/ui/button-label";
import { cn } from "@/lib/utils";
import story_review_webp from "@/assets/images/story-review.webp";
import story_sketchbook_webp from "@/assets/images/story-sketchbook.webp";

interface WorkshopProps {
  className?: string;
}

export default function Workshop({ className }: WorkshopProps) {
  return (
    <section className={cn("workshop-overview", className)} id={"workshop"} tabIndex={-1} aria-labelledby={"workshop-title"}>
  <div className={"wrap"}>
    <header className={"overview-heading"}>
      <p>Inside the workshop</p>
      <h2 id={"workshop-title"} data-section-heading={""}>Build a personal brand around the work you’ve already done and the work you want next.</h2>
    </header>
    <div className={"overview-grid"}>
      <article className={"overview-card"}>
        <div><p className={"overview-value"} aria-label={"$79"}><span aria-hidden={"true"}>$<span data-overview-count={"79"}>79</span></span></p><h3>Workshop ticket<br />per person</h3></div>
        <a href={"#register"}><ButtonLabel>View registration</ButtonLabel></a>
      </article>
      <article className={"overview-card overview-photo"}>
        <img src={story_review_webp.src} alt={"Known symbol"} loading={"lazy"} />
        <div><p className={"overview-value"} aria-label={"180 minutes"}><span aria-hidden={"true"}><span data-overview-count={"180"}>180</span></span></p><h3>Minutes of hands-on<br />practice</h3></div>
      </article>
      <article className={"overview-card"}>
        <div><p className={"overview-value"} aria-label={"3 drafts"}><span aria-hidden={"true"}><span data-overview-count={"3"}>3</span></span></p><h3>Drafts to<br />take home</h3></div>
        <a href={"#practice"}><ButtonLabel>See the exercises</ButtonLabel></a>
      </article>
      <article className={"overview-card overview-photo"}>
        <img src={story_sketchbook_webp.src} alt={"Known symbol"} loading={"lazy"} />
        <div><p className={"overview-value"} aria-label={"3 projects"}><span aria-hidden={"true"}><span data-overview-count={"3"}>3</span></span></p><h3>Projects to<br />build from</h3></div>
      </article>
    </div>
  </div>
</section>
  );
}
