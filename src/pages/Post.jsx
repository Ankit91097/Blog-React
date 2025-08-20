import { useParams, Link } from "react-router";
import posts from "../data/posts.json";
import { FaUserCircle, FaCalendarAlt, FaArrowLeft, FaTag } from "react-icons/fa";
import ReactMarkdown from "react-markdown";

export default function Post() {
  const { id } = useParams();
  const post = posts.find((p) => p.id.toString() === id);

  if (!post) {
    return (
      <div className="p-10 text-center text-gray-500 dark:text-gray-400 text-lg">
        Post not found
      </div>
    );
  }

  return (
    <article className="max-w-4xl mx-auto px-4 md:px-6 lg:px-10 py-8 bg-gray-100">
      {/* Banner */}
      <div className="overflow-hidden rounded-3xl shadow-lg mb-10">
        <img
          src={post.banner}
          alt={post.title}
          className="w-full h-72 md:h-96 object-cover hover:scale-105 transition-transform duration-500"
        />
      </div>

      {/* Title */}
      <h1 className="text-4xl md:text-5xl font-bold text-black mb-6 leading-snug tracking-tight">
        {post.title}
      </h1>

      {/* Author + Date */}
      <div className="flex flex-wrap items-center gap-6 text-gray-600 dark:text-gray-400 mb-8">
        <span className="flex items-center gap-2 text-base">
          <FaUserCircle className="text-blue-500 text-lg" />
          {post.author}
        </span>
        <span className="flex items-center gap-2 text-base">
          <FaCalendarAlt className="text-green-500 text-lg" />
          {new Date(post.date).toLocaleDateString("en-US", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </span>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-3 mb-10">
        {post.tags.map((tag, idx) => (
          <span
            key={idx}
            className="flex items-center gap-1 px-4 py-1.5 text-sm rounded-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 shadow-sm"
          >
            <FaTag className="text-gray-500 text-xs" />
            {tag}
          </span>
        ))}
      </div>

      {/* Content */}
      <div className="prose prose-lg dark:prose-invert max-w-none leading-relaxed">
        {post.content.split("\n").map((line, idx) => (
          <p key={idx} className="mb-4">
            {line}
          </p>
        ))}
      </div>

      {/* Back Button */}
      <div className="mt-12">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-blue-600 text-white hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 transition-colors"
        >
          <FaArrowLeft /> Back to Home
        </Link>
      </div>
    </article>
  );
}
