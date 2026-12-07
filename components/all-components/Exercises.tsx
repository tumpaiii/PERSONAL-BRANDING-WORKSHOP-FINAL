import WorkshopVideo from "@/components/ui/workshop-video";
import { cn } from "@/lib/utils";
import exercise_polished_webp from "@/assets/images/exercise-polished.webp";
import practice_intro_webp from "@/assets/images/practice-intro.webp";
import practice_threads_webp from "@/assets/images/practice-threads.webp";
import practice_writing_square_webp from "@/assets/images/practice-writing-square.webp";

interface ExercisesProps {
  className?: string;
}

export default function Exercises({ className }: ExercisesProps) {
  return (
    <div className={cn("exercise-sequence", className)}>
<section className={"exercise-film"} id={"exercise-film"} aria-labelledby={"exercise-film-title"}>
  <div className={"exercise-film-stage"}>
    <h2 id={"exercise-film-title"} data-section-heading={""} className={"exercise-film-title"}>
      <span>Make your</span>
      <span className={"exercise-film-line"}><span>Work</span> <span className={"exercise-film-slot"} aria-hidden={"true"}></span> <span>known.</span></span>
    </h2>
    <div className={"exercise-film-media"}>
      <WorkshopVideo clip="exercise" poster={exercise_polished_webp.src} label={"Overhead view of people working with notes and documents"} />
    </div>
  </div>
</section>
<section className={"practice-section"} id={"practice"} aria-labelledby={"practice-title"}>
  <div className={"practice-stage wrap"}>
    <header className={"practice-intro"}>
      <h2 id={"practice-title"} data-section-heading={""}>What you’ll work on</h2>
      <p>Bring three projects you’re proud of. You’ll use them to write an introduction, a short bio, and a first post that shows how you work.</p>
    </header>
    <div className={"practice-panels"}>
      <article className={"practice-step"}>
        <div className={"practice-copy"}><h3 id={"positioning"}>Find your through line</h3><p>Look at three projects you’re proud of. Spot the problem people keep trusting you to solve, then decide who you want to help next.</p></div>
        <img src={practice_threads_webp.src} width={"800"} height={"450"} alt={"A planner and stationery laid out on a desk"} loading={"lazy"} />
      </article>
      <article className={"practice-step"}>
        <div className={"practice-copy"}><h3 id={"introduction"}>Say what you do</h3><p>Write one sentence that names who you help, what you do for them, and what they get out of it. Read it aloud until it sounds like you.</p></div>
        <img src={practice_intro_webp.src} width={"800"} height={"450"} alt={"A woman writing in a notebook beside her laptop"} loading={"lazy"} />
      </article>
      <article className={"practice-step"}>
        <div className={"practice-copy"}><h3 id={"writing"}>Show how you work</h3><p>Pick one decision from a real project. Use it to write a short bio and draft a first post that gives people a reason to remember your work.</p></div>
        <img src={practice_writing_square_webp.src} width={"1050"} height={"1050"} alt={"A person writing notes beside a laptop and coffee"} loading={"lazy"} />
      </article>
    </div>
  </div>
</section>
</div>
  );
}
