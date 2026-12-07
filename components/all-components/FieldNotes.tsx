import ButtonLabel from "@/components/ui/button-label";
import { cn } from "@/lib/utils";
import notes_draft_webp from "@/assets/images/notes-draft.webp";
import notes_intro_webp from "@/assets/images/notes-intro.webp";
import notes_projects_webp from "@/assets/images/notes-projects.webp";

interface FieldNotesProps {
  className?: string;
}

export default function FieldNotes({ className }: FieldNotesProps) {
  return (
    <section className={cn("field-notes", className)} id={"field-notes"} aria-labelledby={"field-notes-title"}>
  <div className={"field-notes-stage"}>
    <header className={"field-notes-heading wrap"}><h2 id={"field-notes-title"} data-section-heading={""}>Workshop field notes</h2></header>
    <div className={"field-notes-track"}>
      <article className={"field-note"}>
        <img src={notes_projects_webp.src} alt={"Two designers reviewing sketches and materials"} />
        <div><p>Positioning</p><h3>Find the thread across your projects</h3><a href={"#positioning"}><ButtonLabel>Explore positioning</ButtonLabel></a></div>
      </article>
      <article className={"field-note"}>
        <img src={notes_intro_webp.src} alt={"A woman holding up an open notebook"} loading={"lazy"} />
        <div><p>Introduction</p><h3>Say what you do in one sentence</h3><a href={"#introduction"}><ButtonLabel>Explore the intro exercise</ButtonLabel></a></div>
      </article>
      <article className={"field-note"}>
        <img src={notes_draft_webp.src} alt={"A pen resting on a handwritten journal"} loading={"lazy"} />
        <div><p>Writing</p><h3>Turn one decision into your first post</h3><a href={"#writing"}><ButtonLabel>Explore the writing exercise</ButtonLabel></a></div>
      </article>
    </div>
  </div>
</section>
  );
}
