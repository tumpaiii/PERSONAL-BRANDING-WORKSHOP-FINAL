import ButtonLabel from "@/components/ui/button-label";
import WorkshopVideo from "@/components/ui/workshop-video";
import { cn } from "@/lib/utils";
import Button from "@/components/ui/button";
import hero_background_poster_webp from "@/assets/images/hero-background-poster.webp";
import logo_svg from "@/assets/icons/logo.svg";

interface HeroProps {
  className?: string;
}

export default function Hero({ className }: HeroProps) {
  return (
    <main className={cn("workshop-hero", className)} id={"top"}>
  <WorkshopVideo clip="hero" className={"workshop-hero-video"} poster={hero_background_poster_webp.src} />
  <nav className={"wrap workshop-nav"} aria-label={"Workshop navigation"}>
    <a className={"workshop-brand"} href={"#top"} aria-label={"Known home"}><img src={logo_svg.src} width={"26"} height={"26"} alt={"Known symbol"} />KNOWN</a>
    <div className={"workshop-nav-links"}>
      <a href={"#top"} aria-current={"page"}><ButtonLabel>Home</ButtonLabel></a><a href={"#workshop"}><ButtonLabel>Workshop</ButtonLabel></a><a href={"#practice"}><ButtonLabel>Exercises</ButtonLabel></a><a href={"#audience"}><ButtonLabel>Who it’s for</ButtonLabel></a><a href={"#facilitator"}><ButtonLabel>Speakers</ButtonLabel></a>
    </div>
    <div className={"workshop-nav-booking"}><a className={"workshop-nav-date"} href={"#details"}><ButtonLabel>Jan 23 · Brooklyn</ButtonLabel></a><Button asChild className={"workshop-hero-cta"}><a href={"#register"}><ButtonLabel>Reserve your seat</ButtonLabel></a></Button></div>
  </nav>
  <div className={"wrap workshop-hero-grid"}>
    <div className={"workshop-hero-copy"}>
      <h1 data-section-heading={""}><span>Make your work</span> <span>easier to talk about.</span></h1>
      <p className={"workshop-hero-description"}>Bring three projects you’re proud of. Turn them into a clearer introduction, a short bio, and a first post.</p>
      <div className={"workshop-hero-actions"}>
        <Button asChild className={"workshop-hero-cta"}><a href={"#register"}><ButtonLabel>Reserve your seat</ButtonLabel></a></Button>
        <a className={"workshop-hero-secondary"} href={"#practice"}><ButtonLabel>Explore the exercises</ButtonLabel></a>
      </div>
    </div>
    <aside className={"workshop-brief"} id={"details"} aria-labelledby={"workshop-brief-title"}>
      <h2 id={"workshop-brief-title"}>What will you work on?</h2>
      <div className={"workshop-tabs"} role={"tablist"} aria-label={"Workshop exercises"}>
        <button type={"button"} id={"tab-intro"} role={"tab"} aria-selected={"false"} aria-controls={"panel-intro"} tabIndex={-1}><ButtonLabel>Introduction</ButtonLabel></button>
        <button type={"button"} id={"tab-bio"} role={"tab"} aria-selected={"false"} aria-controls={"panel-bio"} tabIndex={-1}><ButtonLabel>Short bio</ButtonLabel></button>
        <button type={"button"} id={"tab-post"} role={"tab"} aria-selected={"true"} aria-controls={"panel-post"}><ButtonLabel>Overview</ButtonLabel></button>
      </div>
      <ul className={"workshop-tab-panel"} id={"panel-intro"} role={"tabpanel"} aria-labelledby={"tab-intro"} hidden>
        <li><a href={"#positioning"}><ButtonLabel>Choose who you want to help</ButtonLabel></a></li>
        <li><a href={"#introduction"}><ButtonLabel>Write your one-sentence intro</ButtonLabel></a></li>
        <li><a href={"#introduction"}><ButtonLabel>Practice saying it aloud</ButtonLabel></a></li>
        <li><a href={"#writing"}><ButtonLabel>Adapt it for your bio</ButtonLabel></a></li>
      </ul>
      <ul className={"workshop-tab-panel"} id={"panel-bio"} role={"tabpanel"} aria-labelledby={"tab-bio"} hidden>
        <li><a href={"#positioning"}><ButtonLabel>Find proof in your past projects</ButtonLabel></a></li>
        <li><a href={"#writing"}><ButtonLabel>Turn your intro into a short bio</ButtonLabel></a></li>
        <li><a href={"#writing"}><ButtonLabel>Pick an example that backs it up</ButtonLabel></a></li>
        <li><a href={"#writing"}><ButtonLabel>Put it on LinkedIn or your portfolio</ButtonLabel></a></li>
      </ul>
      <ul className={"workshop-tab-panel"} id={"panel-post"} role={"tabpanel"} aria-labelledby={"tab-post"}>
        <li><a href={"#positioning"}><ButtonLabel>Find what connects your projects</ButtonLabel></a></li>
        <li><a href={"#introduction"}><ButtonLabel>Write a clearer introduction</ButtonLabel></a></li>
        <li><a href={"#writing"}><ButtonLabel>Draft a short bio</ButtonLabel></a></li>
        <li><a href={"#writing"}><ButtonLabel>Write your first post</ButtonLabel></a></li>
      </ul>
      <p className={"workshop-brief-meta"}><time dateTime={"2027-01-23"}>Jan 23, 2027</time> · Brooklyn, NY · $79</p>
    </aside>
  </div>
</main>
  );
}
