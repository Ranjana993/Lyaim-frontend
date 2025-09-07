"use client";

import Link from "next/link";
import ProfileDropdown from "./ProfileDropdown";
import { useSelector } from "react-redux";
import { RootState } from "../store";

export default function Navbar() {
  const profileState = useSelector((state: RootState) => state.profile);
  const { data: profileData } = profileState;

  const displayName = profileData?.username || "User";

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 w-full px-6 py-4 bg-gradient-to-r from-white/95 to-blue-50/95 dark:from-gray-900/95 dark:to-blue-900/95 backdrop-blur-md border-b border-gray-200/50 dark:border-gray-700/50 shadow-lg">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link
          href="/"
          className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105"
        >
          Lyiam
        </Link>

        {/* Profile Dropdown */}
        <ProfileDropdown userName={displayName} />
      </div>
    </nav>
  );
}
