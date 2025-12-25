import { useState } from "react";
import {
  HomeIcon,
  SparklesIcon,
  BuildingOffice2Icon,
  EnvelopeIcon,
  Bars3Icon,
  ArrowRightOnRectangleIcon,
  RocketLaunchIcon,
} from "@heroicons/react/24/outline";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="w-full bg-black/95 backdrop-blur-md border-b border-white/20 shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo / Brand */}
        <div className="flex items-center space-x-2">
          <SparklesIcon className="h-8 w-8 text-white" />
          <h1 className="text-2xl font-bold text-white tracking-tight">
            Learnin
          </h1>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-8 text-gray-300 font-medium">
          <li className="flex items-center space-x-2 hover:text-white cursor-pointer transition-colors duration-200 group">
            <HomeIcon className="h-5 w-5 group-hover:text-white" />
            <span>Home</span>
          </li>
          <li className="flex items-center space-x-2 hover:text-white cursor-pointer transition-colors duration-200 group">
            <SparklesIcon className="h-5 w-5 group-hover:text-white" />
            <span>Features</span>
          </li>
          <li className="flex items-center space-x-2 hover:text-white cursor-pointer transition-colors duration-200 group">
            <BuildingOffice2Icon className="h-5 w-5 group-hover:text-white" />
            <span>Schools</span>
          </li>
          <li className="flex items-center space-x-2 hover:text-white cursor-pointer transition-colors duration-200 group">
            <EnvelopeIcon className="h-5 w-5 group-hover:text-white" />
            <span>Contact</span>
          </li>
        </ul>

        {/* Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <button className="flex items-center space-x-2 px-4 py-2 rounded-xl border border-white/30 text-gray-300 hover:border-white hover:text-white transition-all duration-200 shadow-sm hover:shadow-md">
            <ArrowRightOnRectangleIcon className="h-4 w-4" />
            <span>Login</span>
          </button>
          <button className="flex items-center space-x-2 px-6 py-2.5 rounded-xl bg-white text-black font-medium hover:bg-gray-100 transition-all duration-200 shadow-md hover:shadow-lg">
            <RocketLaunchIcon className="h-4 w-4" />
            <span>Get Started</span>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 text-gray-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors duration-200"
        >
          <Bars3Icon className="h-6 w-6" />
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-black/95 border-t border-white/20 px-4 pb-4 space-y-4 animate-in slide-in-from-top-2 duration-200">
          <div className="space-y-3 pt-2">
            <p className="flex items-center space-x-3 cursor-pointer text-gray-300 hover:text-white transition-colors duration-200">
              <HomeIcon className="h-5 w-5" />
              <span>Home</span>
            </p>
            <p className="flex items-center space-x-3 cursor-pointer text-gray-300 hover:text-white transition-colors duration-200">
              <SparklesIcon className="h-5 w-5" />
              <span>Features</span>
            </p>
            <p className="flex items-center space-x-3 cursor-pointer text-gray-300 hover:text-white transition-colors duration-200">
              <BuildingOffice2Icon className="h-5 w-5" />
              <span>Schools</span>
            </p>
            <p className="flex items-center space-x-3 cursor-pointer text-gray-300 hover:text-white transition-colors duration-200">
              <EnvelopeIcon className="h-5 w-5" />
              <span>Contact</span>
            </p>
          </div>

          <div className="pt-4 flex flex-col space-y-3 sm:flex-row sm:space-y-0 sm:space-x-3">
            <button className="flex-1 flex items-center justify-center space-x-2 py-3 rounded-xl border border-white/30 text-gray-300 hover:border-white hover:text-white transition-all duration-200">
              <ArrowRightOnRectangleIcon className="h-4 w-4" />
              <span>Login</span>
            </button>
            <button className="flex-1 flex items-center justify-center space-x-2 py-3 rounded-xl bg-white text-black font-medium hover:bg-gray-100 transition-all duration-200 shadow-md">
              <RocketLaunchIcon className="h-4 w-4" />
              <span>Get Started</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}