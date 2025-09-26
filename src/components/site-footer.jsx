import Link from "next/link";

const navLinks = [
  { href: "/foundation", label: "About OLF" },
  { href: "/medical-clinic", label: "Clinic Outreach" },
  { href: "/initiatives", label: "Programs" },
  { href: "/media", label: "Media & Recognition" },
];

export default function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto w-full max-w-6xl px-6 py-8 sm:py-10">
        <div className="grid gap-8 sm:grid-cols-[2fr_1fr]">
          <div className="space-y-3">
            <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700">
              One Light Foundation
            </p>
            <p className="max-w-xl text-sm text-slate-600">
              Advancing equitable healthcare access and educational empowerment
              for underserved communities across Bangladesh and beyond.
            </p>
            <p className="text-xs text-slate-500">
              Built to support Nur Sarah Kader's continued philanthropic impact.
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-700">Quick links</p>
            <ul className="mt-3 flex flex-col gap-2 text-sm text-slate-600">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-emerald-700"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              {/* <li className="text-xs text-slate-400">
                Add external links near each section to share clinic forms,
                articles, or donation portals.
              </li> */}
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-slate-200 pt-4 text-xs text-slate-400">
          (c) {new Date().getFullYear()} One Light Foundation. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
