"use client";

import {
  Mail,
  Phone,
  MapPin,
  Facebook,
  Linkedin,
  Instagram,
} from "lucide-react";

export default function ContactInfo() {
  return (
    <div className="flex flex-col h-full">
      <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-md rounded-2xl p-8 shadow-2xl border border-gray-200/50 dark:border-gray-700/50">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
          Let&apos;s Connect
        </h2>
        <p className="text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
          Have something on your mind? We&apos;d love to hear from you! Send us
          a message and we&apos;ll respond as soon as possible.
        </p>

        {/* Contact Details */}
        <div className="space-y-6">
          <div className="flex items-center space-x-4">
            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-blue-600">
              <Mail className="h-5 w-5 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white">
                Email
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                support@lyiam.com
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-r from-purple-500 to-purple-600">
              <Phone className="h-5 w-5 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white">
                Phone
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                +1 (555) 123-4567
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-r from-green-500 to-green-600">
              <MapPin className="h-5 w-5 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white">
                Address
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                123 Fantasy Street, Sports City, SC 12345
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Social Media */}
      <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-md rounded-2xl p-8 shadow-2xl border border-gray-200/50 dark:border-gray-700/50 mt-auto">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
          Follow Us
        </h3>
        <div className="flex space-x-4">
          <button className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-600 hover:bg-blue-700 transition-colors">
            <Facebook className="h-5 w-5 text-white" />
          </button>
          <button className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-500 hover:bg-blue-600 transition-colors">
            <Linkedin className="h-5 w-5 text-white" />
          </button>
          <button className="flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 transition-colors">
            <Instagram className="h-5 w-5 text-white" />
          </button>
          <button className="flex items-center justify-center w-12 h-12 rounded-full bg-red-500 hover:bg-red-600 transition-colors">
            <Mail className="h-5 w-5 text-white" />
          </button>
        </div>
      </div>
    </div>
  );
}
