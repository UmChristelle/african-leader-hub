import { StoryCard, StoryCardGrid } from "@/components/story-card";

type Person = {
  id: string;
  name: string;
  projectName: string;
  sector?: string;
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
      <StoryCardGrid compact>
        {people.map((person, index) => {
          const story = person.testimonials.find((item) => item.slug);
          return (
            <StoryCard
              key={person.id}
              index={index}
              compact
              name={person.name}
              business={person.projectName}
              summary={person.biography}
              location={person.location}
              sector={person.sector?.trim() || ""}
              photoUrl={person.photoAsset?.url}
              href={story?.slug ? `/programs/${programSlug}/stories/${story.slug}` : null}
            />
          );
        })}
      </StoryCardGrid>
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
