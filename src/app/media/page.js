import SectionHeading from "@/components/section-heading";
import ResourceList from "@/components/resource-list";

export const metadata = {
  title: "Media | One Light Foundation",
  description:
    "Aggregate news articles, recognition, and multimedia that share The One Light Foundation's story.",
};

const newsArticles = [
  {
    title: "OneLight Foundation's free medical camp in Faridganj on Friday",
    description: "Published February 26, 2025, to advertise the event by Bangladesher Khabor, media partner of this event",
    note: "Bangladesher Khabor",
    url: "https://www.bangladesherkhabor.net/country/10021"
  },
  {
    title: "OneLight Foundation's free medical camp in Faridganj, Friday",
    description: "Published February 26, 2025, to advertise the event by Amarsangbad, one of the most popular Bangla newspapers in Bangladesh",
    note: "Amarsangbad",
    url: "https://www.amarsangbad.com/m/health/news/307308"
  },
  {
    title: "OneLight Foundation's free medical camp at Faridganj on Friday",
    description: "Published February 26, 2025, to advertise the event",
    note: "The Daily Chandpur Kantha",
    url: "https://www.chandpurkantha24.com/chandpur-district-news/59284/"
  },
];

const recognitionLinks = [
  {
    title: "Recognition of charity work",
    description: "Recognized by Behula Bangla as the top best seller based on book sales in the last 4 years from over 400 books. Proceeds were used to award one-year school supplies to top students in various districts in Bangladesh.",
    note: "Behula Bangla",
    url: "https://en.chandpurtimes.com/nur-received-recognitions-for-charity-work-the-one-light-foundation/"
  },
];

export default function MediaPage() {
  return (
    <div className="space-y-16 sm:space-y-20">
      <SectionHeading
        eyebrow="Media"
        title="Press, recognition, and storytelling"
        description="View articles that demonstrate public trust in The One Light Foundation."
      />

      <section>
        <SectionHeading
          eyebrow="Press coverage"
          title="News articles"
          description="Media channels supported and advertised the event extensively"
        />
        <ResourceList items={newsArticles} />
      </section>

      <section>
        <SectionHeading
          eyebrow="Spotlight"
          title="Recognition of charity work"
          description="Received praise from Publishers, School boards, Dignitaries, and News Channels for this work"
        />
        <ResourceList items={recognitionLinks} />
      </section>

      {/* <section className="rounded-3xl border border-slate-200 bg-white p-8 sm:p-10">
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
      </section> */}
    </div>
  );
}
