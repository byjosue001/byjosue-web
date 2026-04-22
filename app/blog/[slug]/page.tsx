import { notFound } from "next/navigation"
import ReactMarkdown from "react-markdown"
import { getBlogPostBySlug, getEntryContent } from "@/lib/notion"
import { CosmicBackground } from "@/components/blog/cosmic-background"
import { BreathingOrb } from "@/components/blog/breathing-orb"
import { ReadingProgress } from "@/components/blog/reading-progress"
import { BackButton } from "@/components/blog/back-button"
import { MouseSpotlight } from "@/components/blog/mouse-spotlight"

export const dynamic = "force-dynamic"

function formatDate(iso: string): string {
  if (!iso) return ""
  const d = new Date(iso)
  return d.toLocaleDateString("es-ES", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params

  const post = await getBlogPostBySlug(slug)
  if (!post) notFound()

  const markdown = await getEntryContent(post.id)

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#070707]">
      {/* Cosmic star field */}
      <CosmicBackground />

      {/* Breathing consciousness orb */}
      <BreathingOrb />

      {/* Mouse-tracking spotlight */}
      <MouseSpotlight />

      {/* Deep ambient glow layers */}
      <div
        className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(80,80,90,0.12),transparent)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_100%,rgba(60,60,70,0.08),transparent)]"
        aria-hidden="true"
      />

      <ReadingProgress />

      <article
        className="relative z-10 mx-auto max-w-[600px] px-6 py-24 md:py-32"
        style={{ animation: "fadeInUp 1.2s ease-out forwards" }}
      >
        <BackButton />

        {/* Article header */}
        <header className="mb-12">
          <h1 className="mb-4 font-serif text-3xl font-medium leading-tight tracking-tight text-white/90 md:text-4xl">
            {post.title}
          </h1>
          {post.date && (
            <time className="block text-xs tracking-widest text-neutral-500">
              {formatDate(post.date)}
            </time>
          )}
        </header>

        {/* Notion content rendered as Markdown */}
        <div
          className={[
            "prose prose-invert max-w-none",
            "prose-p:leading-[1.8] prose-p:text-neutral-300",
            "prose-headings:font-serif prose-headings:font-medium prose-headings:text-white/90",
            "prose-a:text-neutral-300 prose-a:underline prose-a:decoration-neutral-600 hover:prose-a:text-white hover:prose-a:decoration-neutral-400",
            "prose-blockquote:border-l-neutral-700 prose-blockquote:text-neutral-400 prose-blockquote:font-normal prose-blockquote:not-italic",
            "prose-li:text-neutral-300",
            "prose-strong:text-white/90",
            "prose-code:text-neutral-300",
            "prose-hr:border-neutral-800",
          ].join(" ")}
        >
          <ReactMarkdown>{markdown}</ReactMarkdown>
        </div>
      </article>

      {/* Bottom void gradient */}
      <div
        className="pointer-events-none fixed bottom-0 left-0 right-0 z-0 h-48 bg-gradient-to-t from-[#070707] via-[#070707]/80 to-transparent"
        aria-hidden="true"
      />
    </main>
  )
}
