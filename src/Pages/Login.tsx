import Navbar from "../Component/NavBar/Navbar";

export default function Login() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen flex items-center justify-center bg-black px-4">
        <div className="w-full max-w-md bg-gray-900 shadow-2xl rounded-xl p-8 border border-white/10">
          
          <h2 className="text-3xl font-bold text-center text-white">
            Login
          </h2>
          <p className="text-center text-gray-400 mt-1">
            Welcome back, please sign in
          </p>

          <form className="mt-6 space-y-5">
            {/* Username */}
            <div>
              <label className="block mb-1 text-sm font-medium text-gray-300">Username</label>
              <input
                type="text"
                placeholder="Enter your username"
                className="w-full px-4 py-2 bg-gray-800 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-white text-white placeholder-gray-400"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block mb-1 text-sm font-medium text-gray-300">Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                className="w-full px-4 py-2 bg-gray-800 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-white text-white placeholder-gray-400"
              />
            </div>

            {/* Login button */}
            <button
              type="submit"
              className="w-full bg-white text-black py-2 rounded-xl font-semibold hover:bg-gray-100 transition-all duration-200 shadow-lg"
            >
              Login
            </button>
          </form>

          <p className="text-sm text-center mt-4 text-gray-400">
            Don’t have an account?{" "}
            <span className="text-white cursor-pointer hover:underline">Sign up</span>
          </p>
        </div>
      </div>
    </>
  );
}