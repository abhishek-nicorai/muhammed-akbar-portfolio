import type { ReactNode } from "react";
import Link from "next/link";
import { NAV_LINKS, SOCIAL_LINKS } from "@/constants/navigation";
import { HOMEPAGE_CTA } from "@/constants/cta";

// TODO: replace with the real phone number
const PHONE = { display: "+91 8848218208", tel: "+918848218208" };

// Thin line that grows under a link on hover (same idea as the Header)
const linkLine =
  "relative inline-block after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-500 after:content-[''] hover:after:scale-x-100";

// Outline-style icons
const strokeProps = {
  width: 18,
  height: 18,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

// Solid-style icons (the official X and WhatsApp logos are solid shapes)
const fillProps = {
  width: 16,
  height: 16,
  viewBox: "0 0 24 24",
  fill: "currentColor",
  "aria-hidden": true,
};

const X_ICON = (
  <svg {...fillProps}>
    <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
  </svg>
);

// Key = text to look for inside the label in SOCIAL_LINKS (lowercase)
const SOCIAL_ICONS: Record<string, ReactNode> = {
  instagram: (
    <svg {...strokeProps}>
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  ),
  facebook: (
    <svg {...strokeProps}>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  ),
  email: (
  <svg {...strokeProps}>
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-9 6a2 2 0 0 1-2 0L2 7" />
  </svg>
),
  youtube: (
    <svg {...strokeProps}>
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3z" />
    </svg>
  ),
  whatsapp: (
    <svg {...fillProps}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.3-.15-1.263-.465-2.403-1.485-.888-.795-1.484-1.77-1.66-2.07-.174-.3-.019-.465.13-.615.136-.135.301-.345.451-.52.146-.181.194-.301.297-.496.1-.21.049-.375-.025-.524-.075-.15-.672-1.62-.922-2.206-.24-.584-.487-.51-.672-.51-.172-.015-.371-.015-.571-.015-.2 0-.523.074-.797.359-.273.3-1.045 1.02-1.045 2.475s1.07 2.865 1.219 3.075c.149.18 2.095 3.195 5.076 4.483.714.306 1.272.489 1.705.625.714.227 1.365.195 1.88.121.574-.091 1.767-.721 2.016-1.426.255-.705.255-1.29.18-1.425-.074-.135-.27-.21-.57-.345m-5.446 7.443h-.016c-1.77 0-3.524-.48-5.055-1.38l-.36-.214-3.75.975 1.005-3.645-.239-.375c-.99-1.576-1.516-3.391-1.516-5.26 0-5.445 4.455-9.885 9.942-9.885 2.654 0 5.145 1.035 7.021 2.91 1.875 1.859 2.909 4.35 2.909 6.99-.004 5.444-4.46 9.885-9.935 9.885M20.52 3.449C18.24 1.245 15.24 0 12.045 0 5.463 0 .104 5.334.101 11.893c0 2.096.549 4.14 1.595 5.945L0 24l6.335-1.652c1.746.943 3.71 1.444 5.71 1.447h.006c6.585 0 11.946-5.336 11.949-11.896 0-3.176-1.24-6.165-3.495-8.411" />
    </svg>
  ),
  twitter: X_ICON,
};

// Pick the icon for a label. "X" must match exactly, because a plain
// "contains x" check would match many other words.
function getIcon(label: string): ReactNode | null {
  const l = label.toLowerCase().trim();
  if (l === "x") return X_ICON;
  const key = Object.keys(SOCIAL_ICONS).find((k) => l.includes(k));
  return key ? SOCIAL_ICONS[key] : null;
}

// Cached so Next.js can include the year in the prebuilt page
async function getCurrentYear() {
  "use cache";
  return new Date().getFullYear();
}

export default async function Footer() {
  const year = await getCurrentYear();
  const email = HOMEPAGE_CTA.directEmail;

  return (
    <footer className="bg-footer pb-10 pt-20 text-paper md:pt-28">
      <div className="site-container">
        <div className="grid grid-cols-2 gap-x-8 gap-y-14 lg:grid-cols-12 lg:gap-x-0">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-5">
            <p className="mb-6 font-serif text-2xl font-light uppercase tracking-[0.25em] md:text-3xl">
              Muhammed Akbar
            </p>
            <p className="max-w-xs font-serif text-lg font-light italic leading-relaxed text-paper/70 md:text-xl">
              Crafting visual stories through light &amp; tone
            </p>
          </div>

          {/* Explore */}
          <div className="lg:col-span-3 lg:col-start-7">
            <p className="mb-6 font-sans text-[11px] uppercase tracking-[0.3em] text-paper/60">
              Explore
            </p>
            <ul className="space-y-4">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`${linkLine} font-sans text-sm font-light text-paper/80 transition-colors duration-300 hover:text-paper`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div className="lg:col-span-3">
            <p className="mb-6 font-sans text-[11px] uppercase tracking-[0.3em] text-paper/60">
              Connect
            </p>

            <div className="mb-8 flex flex-col items-start gap-3">
              <a
                href={`mailto:${email}`}
                className={`${linkLine} break-all font-serif text-lg font-light text-paper md:text-xl`}
              >
                {email}
              </a>
              <a
                href={`tel:${PHONE.tel}`}
                className={`${linkLine} font-serif text-lg font-light text-paper md:text-xl`}
              >
                {PHONE.display}
              </a>
            </div>

            {/* Social icons (labels without a matching icon fall back to text) */}
            <ul className="flex flex-wrap items-center gap-3">
              {SOCIAL_LINKS.map((social) => {
                const icon = getIcon(social.label);
                return (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className={
                        icon
                          ? "flex h-11 w-11 items-center justify-center rounded-full border border-paper/30 text-paper transition-colors duration-300 hover:border-paper hover:bg-paper hover:text-footer"
                          : `${linkLine} font-sans text-xs uppercase tracking-[0.2em] text-paper/80 hover:text-paper`
                      }
                    >
                      {icon ?? social.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 flex flex-col gap-3 border-t border-paper/15 pt-8 font-sans text-[11px] tracking-wider text-paper/60 md:mt-24 md:flex-row md:items-center md:justify-between">
          <p>&copy; {year} Muhammed Akbar. All rights reserved.</p>
          <p className="uppercase tracking-[0.25em]">
            Thrissur, Kerala &bull; Available Worldwide
          </p>
        </div>
      </div>
    </footer>
  );
}