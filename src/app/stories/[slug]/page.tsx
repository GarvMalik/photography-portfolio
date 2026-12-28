import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StoryDetail } from "@/components/StoryDetail";
import { getStory, STORIES } from "@/lib/stories";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false; // unknown slugs return a real 404

export const generateStaticParams = () => STORIES.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const story = getStory((await params).slug);
  if (!story) return {};
  return {
    title: story.title,
    description: story.excerpt,
    openGraph: { title: story.title, description: story.excerpt, type: "article", images: ["/og.jpg"] },
  };
}

export default async function StoryPage({ params }: Props) {
  const story = getStory((await params).slug);
  if (!story) notFound();
  return <StoryDetail story={story} />;
}
