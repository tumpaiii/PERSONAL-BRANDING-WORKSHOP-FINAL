import WorkshopVideo from "@/components/ui/workshop-video";
import { cn } from "@/lib/utils";
import speaker_amara_webp from "@/assets/images/speaker-amara.webp";
import speaker_intro_poster_webp from "@/assets/images/speaker-intro-poster.webp";
import speaker_maya_webp from "@/assets/images/speaker-maya.webp";
import speaker_nolan_webp from "@/assets/images/speaker-nolan.webp";
import speaker_raj_webp from "@/assets/images/speaker-raj.webp";

interface SpeakersProps {
  className?: string;
}

export default function Speakers({ className }: SpeakersProps) {
  return (
    <section className={cn("facilitator", className)} id={"facilitator"} aria-labelledby={"facilitator-title"}>
  <header className={"speaker-intro"}>
    <WorkshopVideo clip="speaker" className={"speaker-intro-video"} poster={speaker_intro_poster_webp.src} />
    <div className={"wrap speaker-intro-copy"}>
      <h2 id={"facilitator-title"} data-section-heading={""}>Workshop speakers</h2>
      <p>Meet the people behind the exercises.<br />Explore the sample speaker lineup.</p>
    </div>
  </header>
  <div className={"speaker-card-layer"}>
    <div className={"wrap"}>
      <div className={"speaker-gallery"}>
        <article className={"speaker-card"}>
          <figure><img src={speaker_maya_webp.src} alt={"Known symbol"} loading={"lazy"} /></figure>
          <h3>Maya Ellis</h3>
          <p className={"speaker-company"}>Fieldline Studio · Positioning</p>
          <p>Find the thread<br />across your projects.</p>
        </article>
        <article className={"speaker-card"}>
          <figure><img src={speaker_nolan_webp.src} alt={"Known symbol"} loading={"lazy"} /></figure>
          <h3>Nolan Reed</h3>
          <p className={"speaker-company"}>Clearform Creative · Your introduction</p>
          <p>Practice saying what you do<br />in one sentence.</p>
        </article>
        <article className={"speaker-card"}>
          <figure><img src={speaker_amara_webp.src} alt={"Known symbol"} loading={"lazy"} /></figure>
          <h3>Amara Brooks</h3>
          <p className={"speaker-company"}>Draftwell Editorial · Bio and first post</p>
          <p>Turn one project into two pieces you can share.</p>
        </article>
        <article className={"speaker-card"}>
          <figure><img src={speaker_raj_webp.src} alt={"Known symbol"} loading={"lazy"} /></figure>
          <h3>Raj Mehta</h3>
          <p className={"speaker-company"}>Goodline Strategy · Feedback</p>
          <p>Read your draft aloud and refine what feels unclear.</p>
        </article>
      </div>
    </div>
  </div>
</section>
  );
}
