"use client";

import Link from "next/link";
import FantasyFootball from "./FantasyFootball";
import { useEffect, useState } from "react";
import { setProfileData } from "@/store/profileSlice";
import { api } from "@/api/http";
import { getCookie } from "@/utils/cookies";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store";

export default function Home() {
  const dispatch = useDispatch();
  const profileState = useSelector((state: RootState) => state.profile);
  const { data: profileData } = profileState;
  const [loading, setLoading] = useState(false);

  const fetchProfile = async () => {
    const token = getCookie("auth_token");
    if (token && !profileData) {
      setLoading(true);
      try {
        const response = await api.getProfile();
        dispatch(setProfileData(response.data));
      } catch (error) {
        console.error("Failed to fetch profile:", error);
      } finally {
        setLoading(false);
      }
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []); // Empty dependency array - only runs once on mount

  if (loading) {
    return (
      <div className="fixed inset-0 z-50 bg-gradient-to-br from-gray-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-xl font-semibold text-gray-700">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Original Home Content */}
      <div className="flex items-center justify-center py-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 dark:text-white m-12 leading-tight">
            Kick off your fantasy journey with{" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Lyiam!
            </span>
          </h1>

          {/* Subtitle */}
          <div className="mb-12 max-w-3xl mx-auto">
            <p className="text-xl md:text-2xl text-gray-700 dark:text-gray-200 leading-relaxed font-medium">
              <span className="text-blue-600 dark:text-blue-400 font-semibold">
                Build your dream team
              </span>
              ,{" "}
              <span className="text-purple-600 dark:text-purple-400 font-semibold">
                Dominate the field
              </span>
              , and{" "}
              <span className="text-green-600 dark:text-green-400 font-semibold">
                win big
              </span>
              ! <span className="text-2xl md:text-3xl">🤑</span>
            </p>
          </div>

          {/* Call to Action */}
          <div className="mb-12 max-w-3xl mx-auto">
            <p className="text-2xl md:text-3xl font-bold text-red-500 dark:text-red-400 leading-relaxed drop-shadow-sm">
              SO, WHAT ARE YOU WAITING FOR???
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/register"
              className="group relative inline-flex items-center justify-center px-8 py-2 text-lg font-semibold text-white bg-gradient-to-r from-blue-600 to-purple-600 rounded-full hover:from-blue-700 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              <span className="relative z-10">Join Now</span>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full blur opacity-0 group-hover:opacity-75 transition-opacity duration-300"></div>
            </Link>

            <button className="px-8 py-2 text-lg font-semibold text-gray-700 dark:text-gray-300 border-2 border-gray-300 dark:border-gray-600 rounded-full hover:border-gray-400 dark:hover:border-gray-500 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-300">
              Learn More
            </button>
          </div>

          {/* Features Grid */}
          {/* <div
            id="features"
            className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            <div className="p-6 rounded-2xl bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg flex items-center justify-center mb-4 mx-auto">
                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Lightning Fast
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Experience blazing fast performance with our optimized platform.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg flex items-center justify-center mb-4 mx-auto">
                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Secure
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Your data is protected with enterprise-grade security measures.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-green-600 rounded-lg flex items-center justify-center mb-4 mx-auto">
                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                User Friendly
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Intuitive design that makes complex tasks simple and enjoyable.
              </p>
            </div>
          </div> */}
        </div>
      </div>
      {/* Fantasy Football Section */}
      <FantasyFootball />
    </div>
  );
}
