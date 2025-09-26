import SectionHeading from "@/components/section-heading";

export const metadata = {
  title: "Initiatives | One Light Foundation",
  description:
    "Capture the education and empowerment work that shaped the One Light Foundation before its healthcare expansion.",
};

const initiatives = [
  {
    title: "Scholarship and college navigation",
    description:
      "Designed workshops and one-on-one sessions that demystified applications, personal statements, and financial aid for high school classmates.",
    impact:
      "Helped first-generation students secure guidance counselors, tutors, and alumni mentors to stay on track for university admissions.",
  },
  {
    title: "Empowerment circles",
    description:
      "Created peer-led groups that addressed confidence, leadership, and cultural pride while connecting teens with community role models.",
    impact:
      "Participants reported stronger public speaking skills and a clearer sense of belonging in academic spaces.",
  },
  {
    title: "Chromatic poetry anthology",
    description:
      "Authored a Bengali American poetry collection published by Behula Bangla, celebrating identity and resilience.",
    impact:
      "Earned national recognition and sparked literary discussions that tied art, advocacy, and wellbeing together.",
  },
];

const nextSteps = [
  "Document how early education work informs bedside manner and patient advocacy.",
  "Outline research interests that merge narrative medicine with community health.",
  "Map new initiatives that connect clinic patients with scholarship or vocational resources.",
];

export default function InitiativesPage() {
  return (
    <div className="space-y-16 sm:space-y-20">
      <SectionHeading
        eyebrow="Programs"
        title="Early initiatives in education and empowerment"
        description="Before college, OLF focused on student success, creative expression, and mentorship that honored Bangladeshi heritage."
      />

      <section className="grid gap-6 sm:grid-cols-3">
        {initiatives.map((initiative) => (
          <div
            key={initiative.title}
            className="rounded-2xl border border-slate-200 bg-white p-6"
          >
            <p className="text-lg font-semibold text-slate-900">
              {initiative.title}
            </p>
            <p className="mt-3 text-sm text-slate-600">
              {initiative.description}
            </p>
            <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-emerald-600">
              Impact snapshot
            </p>
            <p className="mt-2 text-sm text-slate-600">{initiative.impact}</p>
          </div>
        ))}
      </section>

      <section className="rounded-3xl border border-emerald-100 bg-white p-8 sm:p-10">
        <h3 className="text-2xl font-semibold text-slate-900">
          Behula Bangla spotlight: Chromatic
        </h3>
        <p className="mt-4 text-sm text-slate-600">
          Chromatic, a poetry collection published by Behula Bangla, celebrates
          Bangladeshi American identity while examining the role of art in
          healing. Its national recognition strengthened OLF outreach by bridging
          cultural pride with wellbeing.
        </p>
        <p className="mt-4 text-xs text-slate-500">
          Add reviews, sales milestones, or speaking engagements related to the
          book to keep the literary impact current.
        </p>
      </section>

      <section>
        <SectionHeading
          eyebrow="Looking ahead"
          title="Linking past programs to future care"
          description="Use these prompts to connect early leadership with next-stage clinical ambitions."
        />
        <ul className="mt-8 space-y-3 text-sm text-slate-600">
          {nextSteps.map((step) => (
            <li key={step} className="flex items-start gap-3">
              <span className="mt-1 h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
              <span>{step}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-8 sm:p-10">
        <h3 className="text-xl font-semibold text-slate-900">Add new projects</h3>
        <p className="mt-4 text-sm text-slate-600">
          Use this page to archive lesson plans, volunteer logs, or future
          empowerment programs. Include external links to photo galleries, press
          coverage, or impact dashboards as they become available.
        </p>
      </section>
    </div>
  );
}
