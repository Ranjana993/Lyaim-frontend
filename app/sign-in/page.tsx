"use client";

import { useState, FormEvent, ChangeEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import toast from "react-hot-toast";
import { Input } from "@/components/ui/input";
import { api } from "@/api/http";
import { setCookie } from "@/utils/cookies";
import { ApiError, FormDataSignin } from "@/types";
import { validate, validateSignin } from "@/utils/validation";




const SignIn = () => {
  const [formData, setFormData] = useState<FormDataSignin>({ email: "", password: "", });
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const router = useRouter();

  // Handle input changes
  const handleChange = (e: ChangeEvent<HTMLInputElement>): void => {
    const { name, value } = e.target;
    setFormData((prev: FormDataSignin) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    // Validate form
    if (!validateSignin(formData as FormDataSignin)) {
      return;
    }
    setIsSubmitting(true);
    try {
      const response = await api.signIn(formData);
      // Set token in cookies
      if (response.data.data.token) {
        setCookie("auth_token", response.data.data.token, 7); // Store token for 7 days
        toast.success("Signed in successfully! Welcome back!");
        router.push("/"); // Redirect to home page
      } else {
        toast.error("Sign in successful but no token received.");
      }
    } catch (error) {
      const apiError = error as ApiError;
      toast.error(apiError?.response?.data?.message || "Something went wrong");
    } finally {
      setIsSubmitting(false);
    }
  };

  const isFormValid: boolean = Boolean(
    formData.email.trim() && formData.password.trim()
  );

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-blue-50 p-2">
      <div className="w-full max-w-2xl">
        {/* Login Card */}
        <div className="bg-white rounded-xl shadow-2xl overflow-hidden">
          <div className="p-4 md:p-6">
            {/* Header */}
            <div className="text-center mb-4 pb-4">
              <h1 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white mb-2 leading-tight">
                🏆 Log In And Continue Your{" "}
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Football Journey
                </span>
              </h1>
              <p className="text-sm md:text-base text-gray-600 dark:text-gray-300 leading-relaxed">
                Welcome back! Sign in to access your fantasy team and continue
                dominating the field.
              </p>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Email Field */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-black mb-1"
                >
                  Email
                </label>
                <Input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>

              {/* Password Field */}
              <div>
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-black mb-1"
                >
                  Password
                </label>
                <Input
                  type="password"
                  id="password"
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                />
              </div>

              {/* Login Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full py-3 rounded-md text-lg font-bold transition ${isFormValid && !isSubmitting
                  ? "bg-green-800 text-white hover:bg-green-900 cursor-pointer"
                  : "bg-gray-400 text-gray-700 cursor-not-allowed"
                  }`}
              >
                {isSubmitting ? (
                  <span className="flex items-center justify-center">
                    <svg
                      className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                    Signing in...
                  </span>
                ) : (
                  "Sign In Now!"
                )}
              </button>
            </form>

            <div className="mt-3 text-black text-center">
              <p className="text-sm">
                Don&apos;t have an account?{" "}
                <Link
                  href="/register"
                  className="text-green-600 font-medium hover:text-green-800 hover:underline transition"
                >
                  Register now
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignIn;