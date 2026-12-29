import { prisma } from "@/lib/prisma";
import { cache } from "react";

const programInclude = {
  imageAsset: true,
  bannerAsset: true,
  brochureAsset: true,
  brochurePreviewAsset: true,
  ogImageAsset: true,
  partners: { include: { logoAsset: true }, orderBy: { sortOrder: "asc" as const } },
  galleryImages: { include: { asset: true }, orderBy: { sortOrder: "asc" as const } },
  objectivesManaged: { where: { published: true }, orderBy: { sortOrder: "asc" as const } },
  outcomes: { where: { published: true }, include: { imageAsset: true }, orderBy: { sortOrder: "asc" as const } },
  activities: { where: { published: true }, include: { imageAsset: true }, orderBy: { sortOrder: "asc" as const } },
  timelinePhases: { where: { published: true }, include: { milestones: { where: { published: true }, orderBy: { sortOrder: "asc" as const } } }, orderBy: { sortOrder: "asc" as const } },
  journeyStages: { where: { published: true }, orderBy: { sortOrder: "asc" as const } },
  testimonials: { where: { published: true }, include: { photoAsset: true, mediaAsset: true, participant: { select: { id: true, name: true, projectName: true, sector: true, published: true, photoAsset: true } } }, orderBy: { sortOrder: "asc" as const } },
  participants: { where: { published: true }, select: { id: true, name: true, projectName: true, sector: true, biography: true, location: true, status: true, photoAsset: true, published: true, programId: true, sortOrder: true, createdAt: true, updatedAt: true, photoAssetId: true, testimonials: { where: { published: true, slug: { not: null } }, select: { id: true, slug: true, storyTitle: true, excerpt: true }, orderBy: { sortOrder: "asc" as const } } }, orderBy: { sortOrder: "asc" as const } },
};

export const getWebsiteSettings = cache(async () => {
  try {
    return await prisma.websiteSettings.findUnique({
      where: { id: "default" },
      include: { logoAsset: true },
    });
  } catch { return null; }
});

export const getOrganizationIdentity = cache(async () => {
  try {
    return await prisma.organizationIdentity.findUnique({
      where: { id: "default" },
      include: { heroAsset: true },
    });
  } catch { return null; }
});

export const getPublishedPrograms = cache(async () => {
  try {
    return await prisma.program.findMany({
      where: { status: "PUBLISHED" },
      include: programInclude,
      orderBy: [{ sortOrder: "asc" }, { title: "asc" }],
    });
  } catch { return []; }
});

export const getPublishedTeam = cache(async () => {
  try {
    return await prisma.teamMember.findMany({
      where: { status: "ACTIVE" },
      include: { imageAsset: true },
      orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
    });
  } catch { return []; }
});

export const getPublishedPartners = cache(async () => {
  try {
    return await prisma.partner.findMany({
      where: { published: true },
      include: { logoAsset: true },
      orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
    });
  } catch { return []; }
});

export const getPublishedImpact = cache(async () => {
  try {
    return await prisma.impactStat.findMany({
      where: { published: true },
      orderBy: [{ sortOrder: "asc" }, { title: "asc" }],
    });
  } catch { return []; }
});

export const getPublishedFaqs = cache(async () => {
  try {
    return await prisma.faq.findMany({
      where: { published: true },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    });
  } catch { return []; }
});

export const getPublishedLegalPages = cache(async () => {
  try {
    return await prisma.legalPage.findMany({
      where: { published: true },
      orderBy: [{ sortOrder: "asc" }, { title: "asc" }],
    });
  } catch { return []; }
});

export const getPublishedPosts = cache(async () => {
  try {
    return await prisma.post.findMany({
      where: { status: "PUBLISHED" },
      include: { featuredImage: true, bannerImage: true },
      orderBy: [{ publishedAt: "desc" }, { createdAt: "desc" }],
    });
  } catch { return []; }
});

export const getContentCategories = cache(async (kind?: "NEWS" | "PROGRAM") => {
  try {
    return await prisma.contentCategory.findMany({
      where: kind ? { kind } : undefined,
      orderBy: [{ kind: "asc" }, { sortOrder: "asc" }, { name: "asc" }],
    });
  } catch { return []; }
});

export const getPublishedCareers = cache(async () => {
  try {
    return await prisma.career.findMany({
      where: { status: "PUBLISHED" },
      orderBy: [{ featured: "desc" }, { postedAt: "desc" }],
    });
  } catch { return []; }
});

export const getProgramBySlug = cache(async (slug: string) => {
  try {
    return await prisma.program.findFirst({
      where: { slug, status: "PUBLISHED" },
      include: {
        ...programInclude,
        galleryImages: { where: { published: true }, include: { asset: true }, orderBy: { sortOrder: "asc" as const } },
      },
    });
  } catch { return null; }
});

const participantStoryInclude = {
  photoAsset: true,
  mediaAsset: true,
  participant: { select: { id: true, name: true, projectName: true, sector: true, published: true, photoAsset: true } },
} as const;

export const getPublishedProgramStories = cache(async (programSlug: string) => {
  try {
    return await prisma.programTestimonial.findMany({
      where: {
        program: { slug: programSlug, status: "PUBLISHED", showTestimonials: true },
        published: true,
        slug: { not: null },
        OR: [{ participantId: null }, { participant: { is: { published: true } } }],
      },
      include: { ...participantStoryInclude, program: { select: { id: true, slug: true, title: true } } },
      orderBy: [{ featured: "desc" }, { sortOrder: "asc" }, { createdAt: "desc" }],
    });
  } catch { return []; }
});

export const getPublishedStoryPaths = cache(async () => {
  try {
    return await prisma.programTestimonial.findMany({
      where: {
        published: true,
        slug: { not: null },
        program: { status: "PUBLISHED", showTestimonials: true },
        OR: [{ participantId: null }, { participant: { is: { published: true } } }],
      },
      select: { slug: true, updatedAt: true, program: { select: { slug: true } } },
    });
  } catch { return []; }
});

export const getProgramStoryBySlug = cache(async (programSlug: string, storySlug: string) => {
  try {
    return await prisma.programTestimonial.findFirst({
      where: {
        slug: storySlug,
        program: { slug: programSlug, status: "PUBLISHED", showTestimonials: true },
        published: true,
        OR: [{ participantId: null }, { participant: { is: { published: true } } }],
      },
      include: { ...participantStoryInclude, program: { select: { id: true, slug: true, title: true } } },
    });
  } catch { return null; }
});

export const getFeaturedAhezaStories = cache(async () => {
  try {
    return await prisma.programTestimonial.findMany({
      where: {
        program: { slug: "aheza" },
        published: true,
        featured: true,
        slug: { not: null },
        participant: { isNot: null },
      },
      include: participantStoryInclude,
      orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
      take: 2,
    });
  } catch { return []; }
});

export const getPublishedAhezaStories = cache(async () => {
  try {
    return await prisma.programTestimonial.findMany({
      where: {
        program: { slug: "aheza" },
        published: true,
        slug: { not: null },
        participant: { isNot: null },
      },
      include: participantStoryInclude,
      orderBy: [{ featured: "desc" }, { sortOrder: "asc" }, { createdAt: "desc" }],
    });
  } catch { return []; }
});

export const getAhezaStoryBySlug = cache(async (slug: string) => {
  try {
    return await prisma.programTestimonial.findFirst({
      where: {
        slug,
        program: { slug: "aheza" },
        published: true,
        participant: { isNot: null },
      },
      include: participantStoryInclude,
    });
  } catch { return null; }
});

export const getPostBySlug = cache(async (slug: string) => {
  try {
    return await prisma.post.findFirst({
      where: { slug, status: "PUBLISHED" },
      include: { featuredImage: true, bannerImage: true },
    });
  } catch { return null; }
});

export const getCareerBySlug = cache(async (slug: string) => {
  try {
    return await prisma.career.findFirst({
      where: { slug, status: "PUBLISHED" },
    });
  } catch { return null; }
});

export const getLegalPageBySlug = cache(async (slug: string) => {
  try {
    return await prisma.legalPage.findFirst({
      where: { slug, published: true },
    });
  } catch { return null; }
});

export function publicContact(settings: Awaited<ReturnType<typeof getWebsiteSettings>>) {
  const email = settings?.emailPrimary || "africanleadershub@gmail.com";
  const phone = settings?.phonePrimary || "+250 788 358 891";
  return {
    email,
    phone,
    telHref: `tel:${phone.replace(/[^\d+]/g, "")}`,
    mailHref: `mailto:${email}`,
    location: `${settings?.city || "Kigali"}, ${settings?.country || "Rwanda"}`,
  };
}
