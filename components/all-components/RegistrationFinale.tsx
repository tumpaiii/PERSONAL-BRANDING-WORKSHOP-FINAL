import ButtonLabel from "@/components/ui/button-label";
import { cn } from "@/lib/utils";


interface RegistrationFinaleProps {
  className?: string;
}

export default function RegistrationFinale({ className }: RegistrationFinaleProps) {
  return (
    <div className={cn("registration-finale", className)}>
<section className={"registration"} id={"register"} aria-labelledby={"registration-title"}>
  <div className={"wrap registration-inner"}>
    <header className={"registration-heading"}>
      <h2 id={"registration-title"} data-section-heading={""}>Reserve your seat</h2>
      <p>Spend three hours turning examples of your work into a clearer introduction, a short bio, and a first post.</p>
    </header>
    <form className={"registration-form"} aria-label={"Workshop registration preview"}>
      <dl className={"registration-summary"}>
        <div><dt>Date</dt><dd>January 23, 2027</dd></div>
        <div><dt>Time</dt><dd>10:00 a.m. to 1:00 p.m. EST</dd></div>
        <div><dt>Workshop ticket</dt><dd>$79 USD per person</dd></div>
      </dl>
      <div className={"registration-fields"}>
        <label>Full name<input type={"text"} autoComplete={"name"} placeholder={"Your name"} required /></label>
        <label>Email address<input type={"email"} autoComplete={"email"} placeholder={"you@example.com"} required /></label>
        <button type={"submit"}><ButtonLabel>Preview registration</ButtonLabel></button>
      </div>
      <p className={"registration-note"} role={"status"}></p>
    </form>
  </div>
</section>
<footer className={"site-footer"}>
  <div className={"wrap"}>
    <div className={"footer-columns"}>
      <div>
        <h2>Proposed venue</h2>
        <p>The Yard Greenpoint</p>
        <p>33 Nassau Ave<br />Brooklyn, NY 11222</p>
        <ul className={"footer-social"} aria-label={"Share this workshop"}>
          <li><a href={"https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fthe-clear-intro-workshop.smallcacao32.chatgpt.site%2F"} aria-label={"Share on LinkedIn"} target={"_blank"} rel={"noopener noreferrer"}><svg viewBox={"0 0 24 24"} width={"17"} height={"17"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}><path d={"M5 9v10M5 5v.01M10 19V9m0 4a4 4 0 0 1 8 0v6"} /></svg></a></li>
          <li><a href={"https://www.facebook.com/sharer/sharer.php?u=https%3A%2F%2Fthe-clear-intro-workshop.smallcacao32.chatgpt.site%2F"} aria-label={"Share on Facebook"} target={"_blank"} rel={"noopener noreferrer"}><svg viewBox={"0 0 24 24"} width={"17"} height={"17"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}><path d={"M14 20v-8h3l.5-3H14V7c0-1 .5-1.5 1.5-1.5H18V3h-3c-3 0-4 1.5-4 4v2H8v3h3v8"} /></svg></a></li>
          <li><a href={"https://twitter.com/intent/tweet?url=https%3A%2F%2Fthe-clear-intro-workshop.smallcacao32.chatgpt.site%2F"} aria-label={"Share on X"} target={"_blank"} rel={"noopener noreferrer"}><svg viewBox={"0 0 24 24"} width={"17"} height={"17"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}><path d={"M4 4h4l12 16h-4L4 4Zm16 0-6.6 7.5M4 20l6.6-7.5"} /></svg></a></li>
        </ul>
      </div>
      <div>
        <h2>Workshop hours</h2>
        <p><time dateTime={"2027-01-23"}>Saturday, January 23, 2027</time></p>
        <p>10:00 a.m. to 1:00 p.m. EST</p>
      </div>
      <nav aria-label={"Footer navigation"}>
        <h2>Explore</h2>
        <a href={"#workshop"}><ButtonLabel>The workshop</ButtonLabel></a>
        <a href={"#practice"}><ButtonLabel>Exercises</ButtonLabel></a>
        <a href={"#audience"}><ButtonLabel>Who it’s for</ButtonLabel></a>
        <a href={"#facilitator"}><ButtonLabel>Speakers</ButtonLabel></a>
        <a href={"#pricing"}><ButtonLabel>Pricing</ButtonLabel></a>
        <a href={"#faq"}><ButtonLabel>FAQ</ButtonLabel></a>
      </nav>
      <div className={"footer-registration"}>
        <h2>Reserve your seat</h2>
        <p>Preview the ticket and registration details.</p>
        <a href={"#register"}><ButtonLabel>View registration</ButtonLabel></a>
      </div>
    </div>
    <div className={"footer-ticket"}>
      <span>Workshop ticket</span>
      <strong>$79 USD per person</strong>
    </div>
    <a className={"footer-brand"} href={"#top"} aria-label={"Known, back to top"}><span className={"footer-word"} aria-hidden={"true"}><span>K</span><span>N</span><span>O</span><span>W</span><span>N</span></span></a>
    <div className={"footer-end"}><span>Personal branding workshop</span><a href={"#top"}><ButtonLabel>Back to top</ButtonLabel></a></div>
  </div>
</footer>
</div>
  );
}
