import ButtonLabel from "@/components/ui/button-label";
import WorkshopVideo from "@/components/ui/workshop-video";
import { cn } from "@/lib/utils";
import audience_career_webp from "@/assets/images/audience-career.webp";
import audience_creative_webp from "@/assets/images/audience-creative.webp";
import audience_founder_webp from "@/assets/images/audience-founder.webp";
import audience_freelance_webp from "@/assets/images/audience-freelance.webp";
import audience_polished_webp from "@/assets/images/audience-polished.webp";

interface AudienceProps {
  className?: string;
}

export default function Audience({ className }: AudienceProps) {
  return (
    <section className={cn("audience", className)} id={"audience"} aria-labelledby={"audience-title"}>
  <header className={"audience-cover"}>
    <WorkshopVideo clip="audience" className={"audience-cover-video"} poster={audience_polished_webp.src} />
    <div className={"wrap audience-cover-copy"}>
      <h2 id={"audience-title"} data-section-heading={""}>Who it’s for</h2>
      <p>Bring the work you’re proud of.<br />Find a clearer way to talk about it.</p>
    </div>
  </header>
  <div className={"audience-fit"}>
    <div className={"fit-stage"}>
      <header className={"wrap fit-intro"}>
        <p>Find your fit</p>
        <h3 data-section-heading={""}>Make your experience easier to explain, wherever you’re headed next.</h3>
      </header>
      <div className={"fit-panels"}>
        <article className={"fit-panel"} id={"audience-fit-1"}>
          <figure className={"fit-panel-image"}><img src={audience_freelance_webp.src} width={"800"} height={"450"} alt={"Known symbol"} loading={"lazy"} /></figure>
          <div className={"fit-panel-copy"}><h4>Freelancers</h4><p>Name the work you want<br />and the clients you can help.</p><a href={"#positioning"}><ButtonLabel>Explore positioning</ButtonLabel></a></div>
        </article>
        <article className={"fit-panel"} id={"audience-fit-2"}>
          <figure className={"fit-panel-image"}><img src={audience_creative_webp.src} width={"800"} height={"450"} alt={"Known symbol"} loading={"lazy"} /></figure>
          <div className={"fit-panel-copy"}><h4>Independent creatives</h4><p>Explain one choice behind a project so people can see how you think.</p><a href={"#writing"}><ButtonLabel>Explore the writing exercise</ButtonLabel></a></div>
        </article>
        <article className={"fit-panel"} id={"audience-fit-3"}>
          <figure className={"fit-panel-image"}><img src={audience_career_webp.src} width={"800"} height={"450"} alt={"Known symbol"} loading={"lazy"} /></figure>
          <div className={"fit-panel-copy"}><h4>Career changers</h4><p>Connect past projects to the roles or clients you want to reach next.</p><a href={"#writing"}><ButtonLabel>Explore the bio exercise</ButtonLabel></a></div>
        </article>
        <article className={"fit-panel"} id={"audience-fit-4"}>
          <figure className={"fit-panel-image"}><img src={audience_founder_webp.src} width={"800"} height={"450"} alt={"Known symbol"} loading={"lazy"} /></figure>
          <div className={"fit-panel-copy"}><h4>Early-stage founders</h4><p>Say who your product helps<br />and why you’re building it.</p><a href={"#introduction"}><ButtonLabel>Explore the intro exercise</ButtonLabel></a></div>
        </article>
      </div>
    </div>
  </div>
</section>
  );
}
