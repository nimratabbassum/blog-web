import { BlogCard } from "@/components/BlogCard";

export default function Blog() {
  const posts = [
    { slug: "nextjs-guide", title: "Next.js Guide", excerpt: "Learn the basics of Next.js" },
    { slug: "ai-in-web", title: "AI in Web Development", excerpt: "Using AI to enhance user experience" },
    { slug: "tailwind-tips", title: "Tailwind Tips", excerpt: "Speed up your workflow with Tailwind" },
  ];

  return (
    <section className="space-y-6">
      <h2 className="text-2xl font-semibold">Latest Posts</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((p) => (
          <BlogCard key={p.slug} {...p} />
        ))}
      </div>
    </section>
  );
}
