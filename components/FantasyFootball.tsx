import { Trophy, Users, BarChart3, Sparkles } from "lucide-react";

export default function FantasyFootball() {
  return (
    <div className="w-full max-w-7xl mx-auto py-20 bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-900 dark:to-blue-900 rounded-3xl px-8 sm:px-12">
      {/* Header Section */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-full text-sm font-semibold mb-4">
          <Sparkles className="w-4 h-4" />
          Fantasy Football
        </div>
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
          EASY TO{" "}
          <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            START{" "}
          </span>
          HARD TO{" "}
          <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            FORGET
          </span>
        </h2>
        <div className="max-w-3xl mx-auto">
          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 leading-relaxed">
            <span className="font-semibold text-gray-900 dark:text-white">
              Choose your league
            </span>
            ,{" "}
            <span className="font-semibold text-gray-900 dark:text-white">
              build your dream team
            </span>
            , and{" "}
            <span className="font-semibold text-gray-900 dark:text-white">
              claim the glory
            </span>{" "}
            with{" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent font-bold">
              epic prizes
            </span>{" "}
            waiting to be won!{" "}
            <span className="text-2xl md:text-3xl">🏆⚽🎉</span>
          </p>
        </div>
      </div>

      {/* Three Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {/* Contest Card */}
        <div className="group relative">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-600 to-blue-400 rounded-2xl blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
            <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
              <Trophy className="w-10 h-10 text-white" strokeWidth={2} />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 text-center">
              Contest
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6 text-center leading-relaxed">
              Join exciting contests and compete with other players from around
              the world
            </p>
            <button className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
              Join Contest
            </button>
          </div>
        </div>

        {/* Choose Team Card */}
        <div className="group relative">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-red-600 to-red-400 rounded-2xl blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
            <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-red-500 to-red-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
              <Users className="w-10 h-10 text-white" strokeWidth={2} />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 text-center">
              Choose Team
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6 text-center leading-relaxed">
              Build your dream team with the best players and create winning
              strategies
            </p>
            <button className="w-full bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
              Select Team
            </button>
          </div>
        </div>

        {/* Leaderboard Card */}
        <div className="group relative">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-yellow-600 to-yellow-400 rounded-2xl blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
            <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
              <BarChart3 className="w-10 h-10 text-white" strokeWidth={2} />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 text-center">
              Leaderboard
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6 text-center leading-relaxed">
              Check your ranking and compete for the top spot in global
              competitions
            </p>
            <button className="w-full bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
              View Rankings
            </button>
          </div>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="text-center mt-16">
        <p className="text-gray-600 dark:text-gray-300 mb-4">
          Ready to start your fantasy journey?
        </p>
        <button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
          Get Started Now
        </button>
      </div>
    </div>
  );
}
