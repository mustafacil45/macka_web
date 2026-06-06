import Link from "next/link";
import { Logo } from "@/components/Logo";
import { site } from "@/lib/site";

const footerLinks = [
  { href: "/", label: "Ana Sayfa" },
  { href: "/hakkimizda", label: "Hakkımızda" },
  { href: "/hizmetlerimiz", label: "Hizmetlerimiz" },
  { href: "/ekibimiz", label: "Ekibimiz" },
  { href: "/iletisim", label: "İletişim" },
];

function LinkedInIcon() {
  return (
    <svg
      className="h-5 w-5"
      fill="currentColor"
      viewBox="0 0 24 24"
      aria-hidden
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 114.127 0 2.062 2.062 0 01-2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg className="h-5 w-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21s7-5.1 7-12a7 7 0 1 0-14 0c0 6.9 7 12 7 12Z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 11.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg className="h-5 w-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M6.6 3.8 8.7 3c1-.4 2 .1 2.4 1l1 2.4c.3.8.1 1.7-.6 2.2l-1.4 1.1a12.3 12.3 0 0 0 4.2 4.2l1.1-1.4c.5-.7 1.4-.9 2.2-.6l2.4 1c.9.4 1.4 1.4 1 2.4l-.8 2.1c-.4 1-1.4 1.6-2.5 1.4C9.6 17.8 4.2 12.4 3.2 4.3c-.2-1.1.4-2.1 1.4-2.5Z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg className="h-5 w-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16v12H4z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="m4 7 8 6 8-6" />
    </svg>
  );
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto bg-[#565656] text-white">
      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-[1.25fr_0.9fr_1.4fr_0.8fr] lg:gap-10">
          <div>
            <Logo variant="footer" className="text-white [&_span]:text-white [&_span:nth-child(2)]:text-white/80 [&_span:nth-child(3)]:text-white/70" />
          </div>

          <div>
            <h2 className="text-sm font-semibold text-white">Hızlı Bağlantılar</h2>
            <nav className="mt-4 flex flex-col gap-3">
              {footerLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-white/70 transition-colors hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-white">İletişim</h2>
            <div className="mt-4 space-y-3 text-sm font-medium text-white/70">
              <a href={site.mapsLink} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 transition-colors hover:text-white">
                <PinIcon />
                <span>{site.address}, Türkiye</span>
              </a>
              <a href={site.phoneHref} className="flex items-center gap-3 transition-colors hover:text-white">
                <PhoneIcon />
                <span>{site.phone}</span>
              </a>
              <a href={`mailto:${site.email}`} className="flex items-center gap-3 transition-colors hover:text-white">
                <MailIcon />
                <span>{site.email}</span>
              </a>
            </div>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-white">Bizi Takip Edin</h2>
            <a
              href={site.linkedIn}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex h-10 w-10 items-center justify-center rounded-[8px] bg-white/10 text-white/70 transition-colors hover:bg-white/15 hover:text-white"
              aria-label="LinkedIn"
            >
              <LinkedInIcon />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-5 text-sm text-white/65 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {site.name}. Tüm hakları saklıdır.</p>
          <Link
            href="/gizlilik-politikasi"
            className="transition-colors hover:text-white"
          >
            Gizlilik Politikası
          </Link>
        </div>
      </div>
    </footer>
  );
}
