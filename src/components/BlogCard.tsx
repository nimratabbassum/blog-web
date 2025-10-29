import Link from "next/link";

export const BlogCard = ({
  slug,
  title,
  excerpt,
}: {
  slug: string;
  title: string;
  excerpt: string;
}) => (
  <div className="bg-white p-4 rounded-2xl shadow-md hover:shadow-lg transition">
    <h3 className="font-bold text-lg mb-2">{title}</h3>
    <p className="text-gray-600">{excerpt}</p>
    <Link
      href={`/blog/${slug}`}
      className="text-blue-600 mt-3 inline-block hover:underline"
    >
      Read More →
    </Link>
  </div>
);
