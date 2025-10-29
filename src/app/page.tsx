import Link from "next/link";

export default function Home() {
  return (
    <section className="text-center space-y-6">
      <h2 className="text-3xl font-bold">Welcome to My Blog ✍️</h2>
      <p className="text-gray-700">
        Discover articles about AI, web development, and productivity.
      </p>
      <Link
        href="/blog"
        className="inline-block mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg"
      >
        Read Blog
      </Link>
    </section>
  );
}
