import posts from "../data/posts.json";
import BlogCard from "../components/BlogCard";

export default function Home() {
  return (
    <div className="max-w-full mx-auto p-10 grid gap-8
                    grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 bg-gray-300">
      {posts.map((post) => (
        <BlogCard key={post.id} post={post} />
      ))}
    </div>
  );
}
