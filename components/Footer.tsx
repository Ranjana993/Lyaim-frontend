export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-white/95 to-blue-50/95 dark:from-gray-900/95 dark:to-blue-900/95 backdrop-blur-md border-t border-gray-200/50 dark:border-gray-700/50 py-8 px-6 shadow-lg">
      <div className="max-w-7xl mx-auto text-center">
        <p className="text-gray-600 dark:text-gray-400 font-medium">
          © 2025{" "}
          <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent font-bold">
            Lyiam
          </span>
          . All rights reserved. Built with Next.js and Tailwind CSS.
        </p>
      </div>
    </footer>
  );
}
