import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import { getEntryBySlug, getEntryContent } from "@/lib/notion";

export const dynamic = "force-dynamic";

export default async function ExploracionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const entry = await getEntryBySlug(slug);
  if (!entry) notFound();

  const markdown = await getEntryContent(entry.id);

  return (
    <main style={{ maxWidth: 720, margin: "0 auto", padding: "2rem 1rem" }}>
      <h1>{entry.title}</h1>
      <hr />
      <article>
        <ReactMarkdown>{markdown}</ReactMarkdown>
      </article>
    </main>
  );
}
