import SectionHeading from "@/components/section-heading";
import Link from "next/link";

export const metadata = {
  title: "Foundation | The One Light Foundation",
  description:
    "Dive into Nur Sarah Kader's founding story, guiding principles, and the biodata that shaped The One Light Foundation.",
};

const milestones = [
  {
    period: "High school",
    title: "Launching The One Light Foundation",
    description:
      "Founded OLF to champion education and empowerment, helping classmates navigate scholarships, mentorship, and new possibilities.",
  },
  {
    period: "Early college",
    title: "Expanding toward healthcare equity",
    description:
      "Clinical training exposed inequities in access and delivery, inspiring a shift toward community-based health services while keeping education at the center.",
  },
  {
    period: "Today",
    title: "Preparing for medical school",
    description:
      "Scaling programs that merge compassionate care, rigorous metrics, and mentorship for future healthcare leaders.",
  },
];

const priorities = [
  {
    title: "Access",
    description:
      "Removing economic, geographic, and cultural barriers that prevent families from seeking care or pursuing education.",
  },
  {
    title: "Education",
    description:
      "Delivering resources that demystify healthcare, preventive practices, and academic pathways for students and caregivers.",
  },
  {
    title: "Support",
    description:
      "Investing in community partnerships that sustain long-term change -- one relationship, clinic, and story at a time.",
  },
];

export default function FoundationPage() {
  return (
    <div className="space-y-16 sm:space-y-20">
      <SectionHeading
        eyebrow="Founder story"
        title="Nur Sarah Kader and The One Light Foundation"
        description="A personal mission to shine a light on students and patients whose potential is limited only by access."
      />

      <section className="grid grid-cols-1 gap-8 md:grid-cols-10">
        <div className="md:col-span-3">
          <img src="/Nur_prof_pic.jpg" alt="Nur Sarah Kader Picture" className="rounded-lg" />
        </div>

        <section className="space-y-6 text-base text-slate-600 md:col-span-7">
          <p>
            Nur Sarah Kader grew up in a family of philanthropists who believed in
            lifting others through education. As a Bangladeshi American high school
            student, she recognized how cultural pride and community support could
            open doors for peers who needed targeted mentoring, resource guidance,
            and confidence.
          </p>
          <p>
            She founded The One Light Foundation (OLF) to continue that tradition --
            a commitment to spark opportunity, empower communities, and make sure
            that personal potential never dims for lack of support. What started
            with scholarship navigation and academic coaching now powers clinical
            outreach, patient advocacy, and health equity.
          </p>
        </section>

      </section>
      <section>
        <SectionHeading
          eyebrow="Evolution"
          title="From classrooms to clinics"
          description="OLF scales thoughtfully: each milestone builds on lessons from education, empathy, and evidence-based care."
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {milestones.map((milestone) => (
            <div
              key={milestone.period}
              className="rounded-2xl border border-slate-200 bg-white p-6"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600">
                {milestone.period}
              </p>
              <p className="mt-3 text-lg font-semibold text-slate-900">
                {milestone.title}
              </p>
              <p className="mt-3 text-sm text-slate-600">
                {milestone.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <SectionHeading
          eyebrow="Guiding principles"
          title="What grounds the foundation"
          description="These priorities inform clinic operations, partnerships, and future medical training."
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {priorities.map((priority) => (
            <div
              key={priority.title}
              className="rounded-2xl border border-emerald-100 bg-white p-6"
            >
              <p className="text-xl font-semibold text-slate-900">
                {priority.title}
              </p>
              <p className="mt-3 text-sm text-slate-600">
                {priority.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-8 sm:p-10">
        <h3 className="text-2xl font-semibold text-slate-900">
          Biodata highlights
        </h3>
        <ul className="mt-4 space-y-3 text-sm text-slate-600">
          <li>
            Founder: <span className="font-semibold">Nur Sarah Kader</span>
          </li>
          <li>Nationality: Bangladeshi American</li>
          <li>
            Current focus: Expanding community
            health programs.
          </li>
          <li>
            Foundation scope: Education, empowerment, access to healthcare, and
            mentorship for emerging philanthropists.
          </li>
          <li className="text-blue-600">
            <Link href="/resume">
              Nur Sarah Kader Resume -{'>'}
            </Link>
          </li>
        </ul>
        {/* <p className="mt-6 text-xs text-slate-500">
          Add academic milestones, research experiences, or volunteer hours here
          as the medical school application portfolio evolves.
        </p> */}
      </section>
    </div>
  );
}
