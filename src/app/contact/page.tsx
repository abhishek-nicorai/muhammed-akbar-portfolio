import ContactForm from "@/components/contact/ContactForm";
import { CONTACT_PAGE_DATA } from "@/constants/contactPage/contact";
import InstagramFeed from "@/components/contact/InstagramFeed";

// Thin line that grows under a link on hover
const linkLine =
  "relative inline-block after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-500 after:content-[''] hover:after:scale-x-100";

// Puts the last word of a line in italics (for the closing lines)
function ItalicLastWord({ text }: { text: string }) {
  const i = text.lastIndexOf(" ");
  return (
    <>
      {text.slice(0, i + 1)}
      <span className="italic">{text.slice(i + 1)}</span>
    </>
  );
}

export default function ContactPage() {
  const data = CONTACT_PAGE_DATA;
  const closingLines = [data.quoteLine1, data.quoteLine2, data.quoteLine3];

  return (
    <main className="w-full bg-paper pb-20 pt-6 text-ink-900 md:pb-32 md:pt-10">
      <div className="site-container">
        <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12 lg:gap-20">
          {/* LEFT: short letter + contact details */}
          <div className="space-y-10 lg:sticky lg:top-32 lg:col-span-5">
            <div className="about-rise">
              <p className="mb-6 flex items-center gap-4 font-sans text-[11px] uppercase tracking-[0.3em] text-ink-500">
                <span className="h-px w-10 bg-ink-300" />
                {data.badgeText}
              </p>
              <h1 className="text-balance font-serif text-4xl font-light leading-[1.15] tracking-tight text-ink-900 sm:text-5xl">
                {data.title}
              </h1>
              <p className="mt-3 font-serif text-2xl font-light italic text-ink-500 sm:text-3xl">
                {data.subheading}
              </p>
            </div>

            <p className="about-rise max-w-md font-sans text-sm font-light leading-relaxed text-ink-700 [--d:0.15s] md:text-base">
              {data.paragraph1}
            </p>

            <div className="about-rise flex flex-col items-start gap-3 font-serif text-xl font-light text-ink-900 [--d:0.3s]">
              <a href={`mailto:${data.email}`} className={`${linkLine} break-all`}>
                {data.email}
              </a>
              <a
                href={`tel:${data.phone.replace(/\s+/g, "")}`}
                className={linkLine}
              >
                {data.phone}
              </a>
            </div>

            {/* Closing lines: the last one is the strongest */}
            <div className="about-rise space-y-1 font-serif text-xl font-light leading-snug [--d:0.45s] md:text-2xl">
              {closingLines.map((line, i) => (
                <p key={i} className={i === 2 ? "text-ink-900" : "text-ink-500"}>
                  <ItalicLastWord text={line} />
                </p>
              ))}
            </div>
          </div>

          {/* RIGHT: form */}
          <div className="about-rise [--d:0.3s] lg:col-span-7 lg:pl-6">
            <ContactForm />
          </div>
        </div>
      </div>
      <InstagramFeed />
    </main>
  );
}