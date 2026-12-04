import { CircleStoryCard, StoryCardGrid } from "@/components/story-card";

type Story = {
  id: string;
  slug: string | null;
  storyTitle: string | null;
  excerpt: string;
  name: string;
  role: string;
  organization: string;
  location: string;
  photoAsset: { url: string; alt: string | null } | null;
  mediaAsset: { url: string } | null;
  participant: { name: string; projectName: string; sector?: string; published: boolean; photoAsset: { url: string; alt: string | null } | null } | null;
};

export function ProgramStoriesGrid({ stories, programSlug, programTitle }: { stories: Story[]; programSlug: string; programTitle: string }) {
  const label = programSlug === "aheza" ? "AHEZA" : programTitle;
  return (
    <StoryCardGrid>
      {stories.filter((story) => story.slug).map((story, index) => {
        const personName = story.participant?.name || story.name;
        const image = story.participant?.photoAsset || story.photoAsset;
        return (
          <CircleStoryCard
            key={story.id}
            index={index}
            label={label}
            sector={story.participant?.sector?.trim() || ""}
            name={personName}
            business={story.participant?.projectName || story.organization}
            summary={story.excerpt || story.storyTitle || "A story from the programme community."}
            photoUrl={image?.url}
            href={`/programs/${programSlug}/stories/${story.slug}`}
          />
        );
      })}
    </StoryCardGrid>
  );
}
