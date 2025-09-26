import SectionHeading from "@/components/section-heading";
import ResourceList from "@/components/resource-list";

export const metadata = {
  title: "Media | One Light Foundation",
  description:
    "Aggregate news articles, recognition, and multimedia that share the One Light Foundation's story.",
};

const newsArticles = [
  {
    title: "News article or press feature 1",
    description: "Summarize the outlet and why the coverage matters for clinic or education work.",
    note: "Replace the placeholder URL with the published link.",
  },
  {
    title: "News article or press feature 2",
    description: "Highlight a story that underscores patient impact, volunteerism, or medical equity.",
    note: "Replace the placeholder URL with the published link.",
  },
  {
    title: "News article or press feature 3",
    description: "Use this slot for coverage in Bangladeshi media, university press, or regional outlets.",
    note: "Replace the placeholder URL with the published link.",
  },
];

const recognitionLinks = [
  {
    title: "Recognition of charity work",
    description: "Describe the award, certificate, or acknowledgment and why it advances the mission.",
    note: "Replace the placeholder URL with documentation or a press release.",
  },
];

export default function MediaPage() {
  return (
    <div className="space-y-16 sm:space-y-20">
      <SectionHeading
        eyebrow="Media"
        title="Press, recognition, and storytelling"
        description="Curate articles, awards, podcast episodes, and videos that demonstrate public trust in the One Light Foundation."
      />

      <section>
        <SectionHeading
          eyebrow="Press coverage"
          title="News articles"
          description="Add three primary stories that best showcase clinical impact, educational advocacy, or community partnerships."
        />
        <ResourceList items={newsArticles} />
      </section>

      <section>
        <SectionHeading
          eyebrow="Spotlight"
          title="Recognition of charity work"
          description="Use this space to link to awards, certificates, or case studies that validate sustained impact."
        />
        <ResourceList items={recognitionLinks} />
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-8 sm:p-10">
        <h3 className="text-xl font-semibold text-slate-900">
          More ideas to feature
        </h3>
        <ul className="mt-4 space-y-3 text-sm text-slate-600">
          <li>Embed podcasts or interviews focused on healthcare equity.</li>
          <li>Link to fundraising pages or donation portals when active.</li>
          <li>Collect testimonials from patients, partners, or volunteers.</li>
        </ul>
        <p className="mt-6 text-xs text-slate-500">
          Duplicate the sections above to create additional categories such as
          speaking engagements, conference posters, or media kits.
        </p>
      </section>
    </div>
  );
}
