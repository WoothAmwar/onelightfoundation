import SectionHeading from "@/components/section-heading";
import ResourceList from "@/components/resource-list";

export const metadata = {
  title: "Medical Clinic | One Light Foundation",
  description:
    "Detail The One Light Foundation clinic model that delivers specialist care, diagnostics, and medications across Bangladesh.",
};

const clinicHighlights = [
  {
    title: "Integrated care days",
    description:
      "Coordinated teams deliver diagnostics, specialist consults, and pharmacy support in one visit so patients leave with a plan and medication in hand.",
  },
  {
    title: "10 Clinic specialties",
    description:
      "Family medicine, internal medicine, OB/GYN, pediatrics, endocrinology, nephrology, cardiology, orthopedics, ophthalmology, and dermatology.",
  },
  {
    title: "Diagnostics on site",
    description:
      "ECG, ultrasound, lab testing, and pharmacist-led counseling remove the cost and travel burden that often prevent follow-up care.",
  },
];

const englishResources = [
  {
    title: "Over a Thousand Patients Receive Free Medical Services in Faridganj",
    description:
      "Organized on Friday (February 28) from 8:30 AM to 6:00 PM at the premises of Moulvibazar in Dhanua Bazar, Bangladesh.",
    note: "The Daily Post",
    url: "https://www.dailypost.net/national/over-a-thousand-patients-receive-free-medical-services-in-faridganj/14841"
  },
];

const bengaliVideos = [
  {
    title: "Video: The Onelight Foundation, a voluntary organization, has organized a free medical camp in Chandpur",
    description: "Facebook video posted by Channel i on February 28, one of the most watched television channels in Bangladesh",
    note: "Channel I | 6k+ views",
    url: "https://www.facebook.com/share/v/1KBwoScHUV"
  },
  {
    title: "Video 2: The Onelight Foundation, a voluntary organization, has organized a free medical camp in Chandpur",
    description: "Facebook video posted by Channel i on March 1, one of the most watched television channels in Bangladesh",
    note: "Channel I | 8k+ views",
    url: "https://www.facebook.com/share/v/1BzeCenwLf"
  },
  {
    title: "Video 3: Thousands of patients get free medical care in Faridganj",
    description: "Facebook video posted by news channel Bangladesher Khabor on March 1, who has over 29K followers on Facebook",
    note: "Bangladesher Khabor | 1k+ views",
    url: "https://www.facebook.com/share/v/1AJJ96PUcP/?mibextid=wwXIfr"
  }
];

export default function MedicalClinicPage() {
  return (
    <div className="space-y-16 sm:space-y-20">
      <SectionHeading
        eyebrow="Clinical outreach"
        title="Delivering equitable care across Bangladesh"
        description="Partnerships with local leaders make specialist care, diagnostics, and medications accessible for thousands of people who otherwise go without."
      />

      <section className="space-y-6 text-base text-slate-600">
        <p>
          The One Light Foundation partners with hospitals, volunteer physicians,
          and local organizations to host clinics that prioritize equity. Each
          activation removes financial and transportation barriers so families in
          rural Bangladesh and metro Dhaka receive the same caliber of care that
          wealthier communities access with ease.
        </p>
        <p>
          People arrive with limited prior care history and leave with diagnoses,
          prescriptions, and a support network. Many patients learn for the first
          time that a path to healing exists, and volunteers witness what it
          means to pair clinical precision with compassion.
        </p>
      </section>

      <section>
        <SectionHeading
          eyebrow="How the clinic works"
          title="Coordinated services in one setting"
          description="Every clinic day is designed to be comprehensive so patients do not need to return multiple times or pay out of pocket."
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {clinicHighlights.map((highlight) => (
            <div
              key={highlight.title}
              className="rounded-2xl border border-emerald-100 bg-white p-6"
            >
              <p className="text-lg font-semibold text-slate-900">
                {highlight.title}
              </p>
              <p className="mt-3 text-sm text-slate-600">
                {highlight.description}
              </p>
            </div>
          ))}
        </div>
      </section>
{/* 
      <section className="rounded-3xl border border-slate-200 bg-white p-8 sm:p-10">
        <h3 className="text-2xl font-semibold text-slate-900">
          Spotlight: partnerships in action
        </h3>
        <p className="mt-4 text-sm text-slate-600">
          Collaborations with local health systems allow thousands of patients to
          see specialists without cost. Use this space to log partner names,
          volunteer rosters, or outcome metrics after each event.
        </p>
        <ul className="mt-6 space-y-3 text-sm text-slate-600">
          <li>Track patient volume by specialty and age group.</li>
          <li>Note common diagnoses that inform future clinic planning.</li>
          <li>Capture quotes or reflections from physicians, patients, and volunteers.</li>
        </ul>
      </section> */}

      <section>
        <SectionHeading
          eyebrow="Medical clinic"
          title="English-language coverage"
          description="Media coverage of OLF written in English"
        />
        <ResourceList items={englishResources} />
      </section>

      <section>
        <SectionHeading
          eyebrow="Video library"
          title="Bengali video stories"
          description="Multimedia content of OLF that centers patient voices and community partners."
        />
        <ResourceList items={bengaliVideos} />
      </section>
    </div>
  );
}
