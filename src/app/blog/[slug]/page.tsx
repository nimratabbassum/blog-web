import { notFound } from "next/navigation";

const posts: Record<string, { title: string; content: string }> = {
  "nextjs-guide": { title: "Next.js Guide", content: "Next.js is a React framework..." },
  "ai-in-web": { title: "AI in Web Development", content: "AI can help automate..." },
  "tailwind-tips": { title: "Tailwind Tips", content: "Use reusable classes..." },
};

export default function BlogPost({ params }: { params: { slug: string } }) {
  const post = posts[params.slug];
  if (!post) notFound();

  return (
    <article className="max-w-3xl mx-auto space-y-4">
      <h1 className="text-3xl font-bold">{post.title}</h1>
      <p className="text-gray-700 leading-relaxed">{post.content}</p>
    </article>
  );
}
