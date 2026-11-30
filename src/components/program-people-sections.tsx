import Link from "next/link";
import { PortraitFrame } from "@/components/portrait-frame";

type Person = {
  id: string;
  name: string;
  projectName: string;
  biography: string;
  location: string;
  status: "ONGOING" | "ALUMNI";
  photoAsset: { url: string; alt: string | null } | null;
  testimonials: { id: string; slug: string | null; storyTitle: string | null }[];
};

function PersonCards({ people, programSlug, alumni }: { people: Person[]; programSlug: string; alumni: boolean }) {
  if (!people.length) return null;
  const heading = alumni ? "Alumni" : "Participants";
  return (
    <section className="space-y-4">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8B4513]">
          {alumni ? "Program graduates" : "Current cohort"}
        </p>
        <h2 className="mt-1 text-2xl font-bold text-stone-900">
          {alumni ? `${heading} of this program` : `${heading} in the program`}
        </h2>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {people.map((person) => {
          const isDemo = person.name.toLowerCase().includes("demo") || person.biography.toLowerCase().includes("demo content");
          return (
            <article key={person.id} className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
              <PortraitFrame
                url={person.photoAsset?.url}
                name={person.name}
                sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
              />
              <div className="p-4">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-semibold text-stone-900">{person.name}</h3>
                  {isDemo ? (
                    <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-amber-900">
                      Demo content
                    </span>
                  ) : null}
                </div>
                {person.projectName ? <p className="mt-1 text-sm text-[#8B4513]">{person.projectName}</p> : null}
                {person.biography ? <p className="mt-2 text-sm leading-6 text-stone-600">{person.biography}</p> : null}
                {person.location ? <p className="mt-2 text-xs text-stone-500">{person.location}</p> : null}
                {person.testimonials.map((story) =>
                  story.slug ? (
                    <Link
                      key={story.id}
                      href={`/programs/${programSlug}/participants/${story.slug}`}
                      className="mt-3 inline-block text-sm font-medium text-[#8B4513] hover:underline"
                    >
                      Read {person.name.split(" ")[0]}&apos;s story &rarr;
                    </Link>
                  ) : null
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export function ProgramPeopleSections({
  participants,
  programSlug,
  showParticipants,
  showAlumni,
}: {
  participants: Person[];
  programSlug: string;
  showParticipants: boolean;
  showAlumni: boolean;
}) {
  const ongoing = participants.filter((person) => person.status === "ONGOING");
  const alumni = participants.filter((person) => person.status === "ALUMNI");
  return (
    <div className="space-y-8">
      {showParticipants ? <PersonCards people={ongoing} programSlug={programSlug} alumni={false} /> : null}
      {showAlumni ? <PersonCards people={alumni} programSlug={programSlug} alumni /> : null}
    </div>
  );
}