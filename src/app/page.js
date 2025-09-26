import Link from "next/link";
import SectionHeading from "@/components/section-heading";

export const metadata = {
  title: "One Light Foundation | Healthcare Equity and Empowerment",
  description:
    "Showcase Nur Sarah Kader's journey in founding The One Light Foundation",
};

const stats = [
  {
    label: "Patients served",
    value: "Thousands",
    description:
      "Rural and metro communities in Bangladesh received diagnostic screenings, lab tests, and counseling at no cost.",
  },
  {
    label: "Specialties covered for free",
    value: "10",
    description:
      "Family medicine, OB/GYN, pediatrics, endocrinology, nephrology, cardiology, orthopedics, ophthalmology, internal medicine, and dermatology.",
  },
  {
    label: "Years of service",
    value: "8+",
    description:
      "Began work in 2017 while in high school to fight for education and empowerment, to providing equitable access to healthcare after witnessing events firsthand while in college, the foundation keeps growing.",
  },
];

const focusAreas = [
  {
    title: "Foundation story",
    description:
      "Discover how Nur Sarah Kader built The One Light Foundation to remove barriers for students and families in Bangladesh.",
    href: "/foundation",
  },
  {
    title: "Medical clinic outreach",
    description:
      "Explore the clinical model that pairs local partners with specialists to deliver equitable care at scale.",
    href: "/medical-clinic",
  },
  {
    title: "Education and empowerment",
    description:
      "Review the early programs that invested in tutoring, scholarship navigation, and creative expression.",
    href: "/initiatives",
  },
  {
    title: "Media and recognition",
    description:
      "Browse press coverage, interviews, and charity features that showcase the foundation's reach.",
    href: "/media",
  },
];

export default function Home() {
  return (
    <div className="space-y-16 sm:space-y-20">
      <section className="space-y-10">
        <div className="space-y-6">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-600">
            The mission
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
            Lighting the path to equitable healthcare, one community at a time
          </h1>
          <p className="max-w-2xl text-lg text-slate-600">
            Nur Sarah Kader founded The One Light Foundation (OLF) to remove barriers to
            opportunity. What began as a high school effort focused on education
            and empowerment now drives large-scale healthcare access across
            Bangladesh, pairing clinical expertise with compassionate community
            partnerships.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/foundation"
            className="rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
          >
            Learn about the foundation
          </Link>
          <Link
            href="/medical-clinic"
            className="rounded-full border border-emerald-200 bg-white px-5 py-2.5 text-sm font-semibold text-emerald-700 transition-colors hover:border-emerald-300 hover:bg-emerald-50"
          >
            See the clinic model
          </Link>
        </div>
      </section>

      <section>
        <SectionHeading
          eyebrow="Impact at a glance"
          title="A foundation rooted in service and equity"
          description="Healthcare access, education, and empowerment intersect across every OLF initiative."
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm"
            >
              <p className="text-3xl font-semibold text-emerald-700">{stat.value}</p>
              <p className="mt-2 text-sm font-semibold uppercase tracking-wide text-slate-500">
                {stat.label}
              </p>
              <p className="mt-3 text-sm text-slate-600">{stat.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <SectionHeading
          eyebrow="Explore the work"
          title="Dive into programs, clinics, and storytelling"
          description="Each page below offers space to list impact metrics, partner organizations, and external links as they become available."
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {focusAreas.map((area) => (
            <Link
              key={area.title}
              href={area.href}
              className="group block h-full rounded-2xl border border-slate-200 bg-white p-6 transition-transform transition-colors hover:-translate-y-1 hover:border-emerald-200 hover:bg-emerald-50"
            >
              <p className="text-lg font-semibold text-slate-900">{area.title}</p>
              <p className="mt-3 text-sm text-slate-600">{area.description}</p>
              <span className="mt-6 inline-flex items-center text-sm font-semibold text-emerald-700">
                {"Continue ->"}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* <section className="rounded-3xl border border-emerald-100 bg-emerald-600 px-6 py-8 text-white sm:px-10 sm:py-12">
        <h2 className="text-2xl font-semibold sm:text-3xl">
          Looking ahead to medical school
        </h2>
        <p className="mt-4 max-w-2xl text-base text-emerald-50">
          The same foundation of service now informs Nur Sarah's future as a
          physician. Use these pages to curate English and Bengali press,
          document clinic metrics, and demonstrate how empathy and rigor power
          her path to medicine.
        </p>
        <p className="mt-6 text-sm text-emerald-100">
          Add new sections or links at any time -- each page is organized to make
          updating stories, numbers, and partner highlights simple.
        </p>
      </section> */}
    </div>
  );
}
