import React, { useState } from 'react';
import { PencilIcon, EyeIcon, TrashIcon } from "@heroicons/react/24/outline";

export default function ViewClasses() {
  const [selectedClasses, setSelectedClasses] = useState([
    "LKG", "UKG", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "+1", "+2"
  ]);

  const handleDelete = (className: string) => {
    setSelectedClasses(prev => prev.filter(c => c !== className));
  };

  const handleView = (className: string) => {
    // Handle view logic, e.g., navigate or open modal
    alert(`Viewing details for ${className}`);
  };

  const handleEdit = (className: string) => {
    // Handle edit logic, e.g., open edit modal
    alert(`Editing ${className}`);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="w-full bg-white rounded-2xl p-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">
          Selected Classes
        </h2>
        <p className="text-gray-600 mb-8 text-center">
          Manage your active classes below
        </p>

        {selectedClasses.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No classes selected yet.</p>
            <button className="mt-4 px-6 py-2 bg-gray-800 text-white rounded-xl font-medium hover:bg-gray-700 transition-all duration-200">
              Add Classes
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
            {selectedClasses.map((className) => (
              <div key={className} className="bg-gray-50 p-6 rounded-xl border border-gray-200">
                <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">
                  {className}
                </h3>
                <div className="flex justify-center space-x-4">
                  <button
                    onClick={() => handleView(className)}
                    className="p-2 text-gray-600 hover:text-blue-600 transition-colors duration-200"
                    title="View Details"
                  >
                    <EyeIcon className="h-6 w-6" />
                  </button>
                  <button
                    onClick={() => handleEdit(className)}
                    className="p-2 text-gray-600 hover:text-green-600 transition-colors duration-200"
                    title="Edit Class"
                  >
                    <PencilIcon className="h-6 w-6" />
                  </button>
                  <button
                    onClick={() => handleDelete(className)}
                    className="p-2 text-gray-600 hover:text-red-600 transition-colors duration-200"
                    title="Delete Class"
                  >
                    <TrashIcon className="h-6 w-6" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}