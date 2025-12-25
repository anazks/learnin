import { RocketLaunchIcon, PlayCircleIcon } from "@heroicons/react/24/outline";
import bannerImage from "../../assets/HomeImages/home.png";

export default function Banner() {
  return (
    <section className="w-full bg-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-center">

        {/* Left Side */}
        <div className="space-y-6 text-center md:text-left">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight">
            DOUBT-SOLVING AI FOR
            <br />
            <span className="text-white">
              STUDENTS
            </span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-gray-300 max-w-xl mx-auto md:mx-0">
            Ask questions directly from your syllabus and get instant, accurate answers.
            Designed for schools, powered by AI.
          </p>

          <ul className="text-gray-300 space-y-3 max-w-md mx-auto md:mx-0">
            <li className="flex items-center gap-3 justify-center md:justify-start">
              <span className="w-2 h-2 bg-white rounded-full flex-shrink-0"></span>
              <span>School-specific syllabus support</span>
            </li>

            <li className="flex items-center gap-3 justify-center md:justify-start">
              <span className="w-2 h-2 bg-white rounded-full flex-shrink-0"></span>
              <span>Chatbot for instant doubt clearing</span>
            </li>

            <li className="flex items-center gap-3 justify-center md:justify-start">
              <span className="w-2 h-2 bg-white rounded-full flex-shrink-0"></span>
              <span>Teacher & Admin dashboard</span>
            </li>
          </ul>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <button className="group flex items-center justify-center gap-2 px-6 py-3 bg-black border-2 border-white text-white rounded-xl font-semibold text-lg hover:bg-white hover:text-black transition-all duration-300 shadow-xl">
              <RocketLaunchIcon className="h-5 w-5" />
              Get Started
            </button>

            <button className="group flex items-center justify-center gap-2 px-6 py-3 bg-white border-2 border-white rounded-xl font-semibold text-black hover:bg-black hover:text-white transition-all duration-300 shadow-xl">
              <PlayCircleIcon className="h-5 w-5" />
              Live Demo
            </button>
          </div>
        </div>

        {/* Right Side Image */}
        <div className="flex justify-center">
          <div className="relative group w-full max-w-lg">
            <img
              src={bannerImage}
              alt="Learning AI Banner"
              className="w-full rounded-2xl shadow-2xl ring-1 ring-white/20"
            />

            {/* Hover glow */}
            <div className="absolute -inset-3 bg-gradient-to-r from-white/5 to-gray-200/5 rounded-2xl blur-2xl opacity-0 group-hover:opacity-100 transition duration-500"></div>
          </div>
        </div>
      </div>
    </section>
  );
}