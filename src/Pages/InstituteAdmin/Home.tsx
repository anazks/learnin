import React, { useState } from "react";
import Navbar from "../../Component/NavBar/Navbar";
import {
  UsersIcon,
  AcademicCapIcon,
  UserGroupIcon,
  ChatBubbleLeftRightIcon,
  ChartBarIcon,
  PlusIcon,
} from "@heroicons/react/24/outline";
import SelectClass from "../../Component/Class/SelectClass";

export default function Home() {
  const [showClassSelector, setShowClassSelector] = useState(false);

  const toggleClassSelector = () => {
    setShowClassSelector(!showClassSelector);
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-100 px-6 py-8">
        {/* Page title */}
        

        {/* Analytics cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-200">
            <div className="flex items-center justify-between mb-3">
              <UsersIcon className="h-8 w-8 text-gray-700" />
              <div className="text-xs text-gray-500">+12% from last month</div>
            </div>
            <h3 className="text-gray-600 text-sm font-medium mb-1">Total Students</h3>
            <p className="text-3xl font-bold text-gray-900">1,240</p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-200">
            <div className="flex items-center justify-between mb-3">
              <AcademicCapIcon className="h-8 w-8 text-gray-700" />
              <div className="text-xs text-gray-500">+3 from last month</div>
            </div>
            <h3 className="text-gray-600 text-sm font-medium mb-1">Total Classes</h3>
            <p className="text-3xl font-bold text-gray-900">32</p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-200">
            <div className="flex items-center justify-between mb-3">
              <UserGroupIcon className="h-8 w-8 text-gray-700" />
              <div className="text-xs text-gray-500">+5% from last month</div>
            </div>
            <h3 className="text-gray-600 text-sm font-medium mb-1">Active Users</h3>
            <p className="text-3xl font-bold text-gray-900">578</p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-200">
            <div className="flex items-center justify-between mb-3">
              <ChatBubbleLeftRightIcon className="h-8 w-8 text-gray-700" />
              <div className="text-xs text-gray-500">+28% from last month</div>
            </div>
            <h3 className="text-gray-600 text-sm font-medium mb-1">Queries Solved</h3>
            <p className="text-3xl font-bold text-gray-900">3,421</p>
          </div>
        </div>

        {/* Analytics / Graph section */}
      

        {/* Add buttons section */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className={`bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden transition-all duration-500 ease-in-out ${showClassSelector ? 'md:col-span-2 max-h-[2000px]' : 'max-h-64 hover:shadow-xl min-h-64 flex items-center'}`}>
            {!showClassSelector ? (
              <div className="p-8 w-full flex flex-col justify-center">
                <div className="flex items-center mb-4">
                  <AcademicCapIcon className="h-8 w-8 text-gray-700 mr-3" />
                  <h3 className="text-xl font-semibold text-gray-900">
                    Add Classes
                  </h3>
                </div>
                <p className="text-gray-600 mb-6">
                  Create and manage college classes with ease
                </p>
                <button 
                  onClick={toggleClassSelector}
                  className="flex items-center px-6 py-3 bg-gray-200 text-gray-800 rounded-xl font-medium hover:bg-gray-300 transition-all duration-200 shadow-md hover:shadow-lg self-start"
                >
                  <PlusIcon className="h-5 w-5 mr-2" />
                  Add Class
                </button>
              </div>
            ) : (
              <div className="overflow-hidden">
                <div className="p-8 transition-all duration-500">
                  {/* <SelectClass /> */}
                </div>
                <div className="px-8 pb-8 flex gap-3 justify-end bg-white">
                  <button 
                    onClick={toggleClassSelector}
                    className="px-6 py-3 bg-gray-200 text-gray-800 rounded-xl font-medium hover:bg-gray-300 transition-all duration-200"
                  >
                    Cancel
                  </button>
                  <button 
                    className="px-6 py-3 bg-gray-800 text-white rounded-xl font-medium hover:bg-gray-700 transition-all duration-200"
                  >
                    Save Classes
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className={`bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-200 ${showClassSelector ? 'md:col-span-2' : 'min-h-64 flex items-center'}`}>
            <div className="flex flex-col justify-center w-full">
              <div className="flex items-center mb-4">
                <UsersIcon className="h-8 w-8 text-gray-700 mr-3" />
                <h3 className="text-xl font-semibold text-gray-900">
                  Add Students
                </h3>
              </div>
              <p className="text-gray-600 mb-6">
                Register new students to the system securely
              </p>
              <button className="flex items-center px-6 py-3 bg-gray-200 text-gray-800 rounded-xl font-medium hover:bg-gray-300 transition-all duration-200 shadow-md hover:shadow-lg self-start">
                <PlusIcon className="h-5 w-5 mr-2" />
                Add Student
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}