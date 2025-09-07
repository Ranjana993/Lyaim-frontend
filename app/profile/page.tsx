export default function Profile() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 pt-20">
      <div className="max-w-md mx-auto px-6 py-10">
        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Profile
            </h1>
            <p className="text-gray-600">
              Manage your account settings and preferences
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex flex-col">
              <span className="text-gray-500 text-sm mb-1">Hi,</span>
              <span className="text-lg font-medium text-gray-900">user@example.com</span>
            </div>

            <div className="flex flex-col">
              <span className="text-gray-500 text-sm mb-1">Wallet</span>
              <span className="text-2xl font-bold text-gray-900">$ 0.00</span>
            </div>

            <div className="flex flex-col">
              <span className="text-gray-500 text-sm mb-1">Referral Code</span>
              <div className="bg-gray-100 rounded-lg p-4">
                <span className="text-gray-900 font-mono">Waiting for code...</span>
              </div>
            </div>

            <div className="pt-4">
              <p className="text-gray-600 mb-4">Want to update your profile?</p>
              <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-3 px-4 rounded-lg hover:from-blue-700 hover:to-purple-700 transition duration-300">
                Update
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}