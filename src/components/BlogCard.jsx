import { Link } from "react-router";
import { FaUser, FaCalendarAlt, FaArrowRight } from "react-icons/fa";

export default function BlogCard({ post }) {
  return (
    <Link to={`/post/${post.id}`} className="block group">
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-md 
                      hover:shadow-xl transition-all duration-300 overflow-hidden 
                      flex flex-col h-full"> {/* h-full important */}

        {/* Banner */}
        <div className="relative">
          <img
            src={post.banner}
            alt={post.title}
            className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>

        {/* Content */}
        <div className="p-5 flex flex-col flex-grow">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 group-hover:text-blue-500 transition-colors line-clamp-2">
            {post.title}
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mt-3 line-clamp-3 flex-grow">
            {post.excerpt}
          </p>

          {/* Author + Date */}
          <div className="flex items-center gap-4 mt-4 text-sm text-gray-500 dark:text-gray-400">
            <span className="flex items-center gap-2">
              <FaUser className="text-blue-500" />
              {post.author}
            </span>
            <span className="flex items-center gap-2">
              <FaCalendarAlt className="text-green-500" />
              {new Date(post.date).toDateString()}
            </span>
          </div>

          {/* Read More */}
          <div className="flex items-center gap-2 mt-5 text-blue-600 dark:text-blue-400 font-medium group-hover:gap-3 transition-all">
            Read More <FaArrowRight />
          </div>
        </div>
      </div>
    </Link>
  );
}
