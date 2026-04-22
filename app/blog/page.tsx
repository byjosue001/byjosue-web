import Link from "next/link";
import { getBlogEntries } from "@/lib/notion";

export const dynamic = "force-dynamic";

function formatDate(iso: string): string {
  if (!iso) return "";
  const d = new Date(iso);
  return d.toLocaleDateString("es-ES", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function BlogPage() {
  const posts = await getBlogEntries();

  return (
    <main className="max-w-2xl mx-auto px-6 py-16">
      <h1 className="text-sm font-mono text-neutral-500 uppercase tracking-widest mb-12">
        Registro de Conciencia // Blog
      </h1>

      {posts.length === 0 ? (
        <p className="font-mono text-sm text-neutral-400">
          No hay entradas publicadas todavía.
        </p>
      ) : (
        <div className="flex flex-col gap-12">
          {posts.map((post) => (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              className="group block"
            >
              {post.date && (
                <time className="block font-mono text-xs text-neutral-400 mb-2">
                  {formatDate(post.date)}
                </time>
              )}

              <h2 className="text-2xl font-medium text-neutral-900 mb-3 transition-colors duration-300 group-hover:text-neutral-600">
                {post.title}
              </h2>

              {post.extract && (
                <p className="text-neutral-600 leading-relaxed transition-colors duration-300 group-hover:text-neutral-400">
                  {post.extract}
                </p>
              )}
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}
