"use client";
import { useState, FormEvent, ChangeEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import toast from "react-hot-toast";
import { Input } from "@/components/ui/input";
import { api } from "@/api/http";
import { setCookie } from "@/utils/cookies";
import { validate } from "@/utils/validation";
import { ApiError, FormData, FormErrors } from "@/types";


const Register = () => {
  const [formData, setFormData] = useState<FormData>({ username: "", email: "", password: "", referralCode: "" });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [showTermsModal, setShowTermsModal] = useState<boolean>(false);
  const [acceptedTermsInModal, setAcceptedTermsInModal] = useState<boolean>(false);
  const router = useRouter();

  // Handle input changes
  const handleChange = (e: ChangeEvent<HTMLInputElement>): void => {
    const { name, value } = e.target;
    setFormData((prev: FormData) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    const validationErrors = validate(formData as FormData);
    setErrors(validationErrors);

    // Show all validation errors in toast
    if (Object.keys(validationErrors).length > 0) {
      Object.values(validationErrors).forEach((error) => {
        if (error) toast.error(error);
      });
      return;
    }
    // Show terms and conditions modal before proceeding
    setShowTermsModal(true);
  };

  const handleRegister = async (): Promise<void> => {
    if (!acceptedTermsInModal) {
      toast.error("You must accept the terms and conditions to register.");
      return;
    }
    setIsSubmitting(true);
    setShowTermsModal(false);

    try {
      // Prepare data for API call
      const { referralCode, ...registrationData } = formData;
      const payload = referralCode ? { ...registrationData, referralCode } : registrationData;

      // API call
      const response = await api.register(payload);
      // Set token in cookies
      if (response.data.token) {
        setCookie("auth_token", response?.data?.token, 7); // Store token for 7 days
        toast.success("Registered successfully! Welcome to the team!");
        router.push("/"); // Redirect to home page
      } else {
        toast.error("Registration successful but no token received.");
      }
    } catch (error) {
      const apiError = error as ApiError;
      toast.error(apiError?.response?.data?.message || "Something went wrong");
    } finally {
      setIsSubmitting(false);
    }
  };

  const isFormValid: boolean = Boolean(
    formData.username.trim() &&
    formData.email.trim() &&
    formData.password.trim()
  );

  return (
    <>
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-blue-50 p-2">
        <div className="w-full max-w-2xl">
          {/* Registration Card */}
          <div className="bg-white rounded-xl shadow-2xl overflow-hidden">
            <div className="p-4 md:p-6">
              {/* Header */}
              <div className="text-center mb-4 pb-4">
                <h1 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white mb-2 leading-tight">
                  🏆 Sign Up Today And{" "}
                  <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    Kickstart Your Football Journey
                  </span>
                </h1>
                <p className="text-sm md:text-base text-gray-600 dark:text-gray-300 leading-relaxed">
                  Join thousands of players and start building your dream team
                  today!
                </p>
              </div>
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Username Field */}
                <div>
                  <label
                    htmlFor="username"
                    className="block text-sm font-medium text-black mb-1"
                  >
                    Username
                  </label>
                  <Input
                    type="text"
                    id="username"
                    name="username"
                    placeholder="Enter your username"
                    value={formData.username}
                    onChange={handleChange}
                  />
                  {errors.username && (
                    <p className="mt-1 text-sm text-red-600">
                      {errors.username}
                    </p>
                  )}
                </div>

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
                  {errors.email && (
                    <p className="mt-1 text-sm text-red-600">{errors.email}</p>
                  )}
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
                    placeholder="Create a strong password"
                    value={formData.password}
                    onChange={handleChange}
                  />
                  {errors.password && (
                    <p className="mt-1 text-sm text-red-600">
                      {errors.password}
                    </p>
                  )}
                </div>

                {/* Referral Code Field */}
                <div>
                  <label
                    htmlFor="referralCode"
                    className="block text-sm font-medium text-black mb-1"
                  >
                    Referral Code (Optional)
                  </label>
                  <Input
                    type="text"
                    id="referralCode"
                    name="referralCode"
                    placeholder="Enter referral code if you have one"
                    value={formData.referralCode}
                    onChange={handleChange}
                  />
                </div>

                {/* Register Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full py-2 rounded-md text-base font-bold transition ${isFormValid && !isSubmitting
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
                      Processing...
                    </span>
                  ) : (
                    "Register Now!"
                  )}
                </button>
              </form>
              <div className="mt-3 text-black text-center">
                <p className="text-sm">
                  Already have an account?{" "}
                  <Link
                    href="/sign-in"
                    className="text-green-600 font-medium hover:text-green-800 hover:underline transition"
                  >
                    Sign in
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Terms and Conditions Modal */}
      {showTermsModal && (
        <div className="fixed inset-0 bg-gray-800 bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold text-green-800 ">
                  Terms and Conditions
                </h2>
                <button
                  onClick={() => setShowTermsModal(false)}
                  className="text-gray-800 hover:text-gray-900 text-xl"
                >
                  &times;
                </button>
              </div>


              <div className="prose max-h-[60vh] overflow-y-auto mb-6 text-black">
                <h3>1. Acceptance of Terms</h3>
                <p>
                  By registering for our football platform, you agree to be
                  bound by these Terms and Conditions. If you do not agree to
                  all the terms, you may not access our services.
                </p>

                <h3>2. User Account</h3>
                <p>
                  You are responsible for maintaining the confidentiality of
                  your account and password. You agree to accept responsibility
                  for all activities that occur under your account.
                </p>

                <h3>3. Code of Conduct</h3>
                <p>
                  You agree to behave respectfully toward other users. Any form
                  of harassment, hate speech, or inappropriate behavior will
                  result in immediate account termination.
                </p>

                <h3>4. Content Ownership</h3>
                <p>
                  You retain ownership of any content you post, but you grant us
                  a license to use, display, and distribute your content on our
                  platform.
                </p>

                <h3>5. Privacy</h3>
                <p>
                  Your privacy is important to us. We will handle your personal
                  information in accordance with our Privacy Policy.
                </p>

                <h3>6. Limitation of Liability</h3>
                <p>
                  We are not liable for any indirect, incidental, special,
                  consequential, or punitive damages resulting from your use of
                  our services.
                </p>

                <h3>7. Modifications to Terms</h3>
                <p>
                  We reserve the right to modify these terms at any time.
                  Continued use of our services after changes constitutes
                  acceptance of the modified terms.
                </p>

                <h3>8. Governing Law</h3>
                <p>
                  These terms shall be governed by and construed in accordance
                  with the laws of your country of residence.
                </p>
              </div>

              <div className="flex items-center mb-4">
                <input
                  id="modal-terms"
                  type="checkbox"
                  checked={acceptedTermsInModal}
                  onChange={() =>
                    setAcceptedTermsInModal(!acceptedTermsInModal)
                  }
                  className="w-4 h-4 text-green-600 border-gray-300 rounded focus:ring-green-500 mr-2"
                />
                <label
                  htmlFor="modal-terms"
                  className="text-sm font-medium text-gray-700"
                >
                  I have read and accept the terms and conditions
                </label>
              </div>

              <div className="flex justify-end space-x-4">
                <button
                  onClick={() => setShowTermsModal(false)}
                  className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-100 transition"
                >
                  Cancel
                </button>
                <button
                  onClick={handleRegister}
                  disabled={!acceptedTermsInModal}
                  className={`px-4 py-2 rounded-md text-white transition ${acceptedTermsInModal
                    ? "bg-green-700 hover:bg-green-800"
                    : "bg-gray-400 cursor-not-allowed"
                    }`}
                >
                  Confirm Registration
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Register;
