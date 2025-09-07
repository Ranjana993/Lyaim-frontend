"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { User, ChevronDown, LogOut } from "lucide-react";
import { deleteCookie } from "@/utils/cookies";
import { clearProfile } from "@/store/profileSlice";

interface ProfileDropdownProps {
  userName?: string;
}

export default function ProfileDropdown({
  userName = "User",
}: ProfileDropdownProps) {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const dispatch = useDispatch();

  // Ensure component is mounted on client side
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    if (!isMounted) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsProfileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isMounted]);

  // Handle logout
  const handleLogout = () => {
    // Delete auth token cookie
    deleteCookie("auth_token");

    // Clear profile data from Redux store
    dispatch(clearProfile());

    // Close dropdown
    setIsProfileOpen(false);

    // Redirect to sign-in page
    router.push("/sign-in");
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <div className="flex items-center space-x-2">
        {/* User Name - Not clickable */}
        <span className="text-gray-700 dark:text-gray-300 font-medium">
          {userName}
        </span>

        {/* Clickable Profile Section */}
        <button
          onClick={() => setIsProfileOpen(!isProfileOpen)}
          className="flex items-center space-x-1 hover:opacity-80 transition-opacity cursor-pointer"
        >
          {/* Avatar */}
          <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-600">
            <User className="h-4 w-4 text-white" />
          </div>

          {/* Dropdown Icon */}
          <ChevronDown
            className={`h-4 w-4 text-gray-500 dark:text-gray-400 transition-transform duration-200 ${
              isProfileOpen ? "rotate-180" : ""
            }`}
          />
        </button>
      </div>

      {/* Dropdown Menu */}
      {isMounted && isProfileOpen && (
        <div className="absolute right-0 mt-3 w-56 bg-white/95 dark:bg-gray-800/95 backdrop-blur-md rounded-xl shadow-2xl border border-gray-200/50 dark:border-gray-700/50 py-2 z-50 animate-in slide-in-from-top-2 duration-200">
          <div className="px-3 py-2 border-b border-gray-100 dark:border-gray-700 mb-1">
            <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
              Account
            </p>
          </div>
          <Link
            href="/about"
            className="flex items-center px-4 py-3 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 dark:hover:from-blue-900/20 dark:hover:to-purple-900/20 transition-all duration-200 group"
            onClick={() => setIsProfileOpen(false)}
          >
            <div className="w-2 h-2 bg-blue-500 rounded-full mr-3 group-hover:scale-125 transition-transform duration-200"></div>
            About
          </Link>
          <Link
            href="/contact"
            className="flex items-center px-4 py-3 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 dark:hover:from-blue-900/20 dark:hover:to-purple-900/20 transition-all duration-200 group"
            onClick={() => setIsProfileOpen(false)}
          >
            <div className="w-2 h-2 bg-purple-500 rounded-full mr-3 group-hover:scale-125 transition-transform duration-200"></div>
            Contact
          </Link>
          <Link
            href="/profile"
            className="flex items-center px-4 py-3 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 dark:hover:from-blue-900/20 dark:hover:to-purple-900/20 transition-all duration-200 group"
            onClick={() => setIsProfileOpen(false)}
          >
            <div className="w-2 h-2 bg-green-500 rounded-full mr-3 group-hover:scale-125 transition-transform duration-200"></div>
            Profile
          </Link>

          {/* Separator */}
          <div className="border-t border-gray-200 dark:border-gray-700 my-1"></div>

          {/* Logout Button */}
          <button
            onClick={handleLogout}
            className="flex items-center w-full px-4 py-3 text-sm font-medium text-red-600 dark:text-red-400 hover:bg-gradient-to-r hover:from-red-50 hover:to-pink-50 dark:hover:from-red-900/20 dark:hover:to-pink-900/20 transition-all duration-200 group"
          >
            <LogOut className="h-4 w-4 mr-3 group-hover:scale-110 transition-transform duration-200" />
            Logout
          </button>
        </div>
      )}
    </div>
  );
}
