import { Link } from "react-router";
import { FaSearch, FaHome, FaBookOpen, FaUserCircle } from "react-icons/fa";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center py-4 px-6 shadow-sm bg-white dark:bg-gray-900">
      {/* Logo */}
      <Link
        to="/"
        className="text-2xl font-bold text-gray-900 dark:text-gray-100 tracking-tight"
      >
        BlogUI
      </Link>

      {/* Search Bar (desktop only) */}
      <div className="relative w-64 hidden sm:block">
        <input
          type="text"
          placeholder="Search posts..."
          className="w-full pl-10 pr-4 py-2 rounded-xl bg-gray-100 dark:bg-gray-800 
                     text-gray-700 dark:text-gray-200 placeholder-gray-500 dark:placeholder-gray-400
                     focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
        />
        <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
      </div>

      {/* Right Side Icons */}
      <div className="flex items-center gap-5 text-gray-600 dark:text-gray-300">
        <Link
          to="/"
          className="hover:text-blue-500 transition-colors"
          title="Home"
        >
          <FaHome size={18} />
        </Link>
        <Link
          to="#"
          className="hover:text-blue-500 transition-colors"
          title="Posts"
        >
          <FaBookOpen size={18} />
        </Link>
        <Link
          to="#"
          className="hover:text-blue-500 transition-colors"
          title="Profile"
        >
          <FaUserCircle size={20} />
        </Link>
      </div>
    </nav>
  );
}
