import { useState } from "react";

export default function SelectClass() {
  const classes = ["LKG", "UKG", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "+1", "+2"];
  const [selectedClasses, setSelectedClasses] = useState<string[]>([]);

  const toggleClass = (className: string) => {
    setSelectedClasses((prev) =>
      prev.includes(className)
        ? prev.filter((c) => c !== className)
        : [...prev, className]
    );
  };

  const handleSave = () => {
    // Handle save logic, e.g., API call
    console.log("Selected classes:", selectedClasses);
    alert(`Saved classes: ${selectedClasses.join(", ")}`);
  };

  return (
    <div className="bg-gray-100 p-6">
      <div className="w-full bg-white rounded-2xl shadow-lg p-6">
        <h2 className="text-3xl font-bold text-gray-900 mb-4 text-center">
          Select School Classes
        </h2>
        <p className="text-gray-600 mb-6 text-center">
          Choose the classes you want to manage
        </p>

        <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3 mb-6">
          {classes.map((className) => (
            <button
              key={className}
              onClick={() => toggleClass(className)}
              className={`p-3 rounded-xl font-semibold text-xs transition-all duration-200 shadow-md ${
                selectedClasses.includes(className)
                  ? "bg-gray-800 text-white shadow-lg transform scale-105"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              {className}
            </button>
          ))}
        </div>

        <div className="flex justify-center">
          <button
            onClick={handleSave}
            disabled={selectedClasses.length === 0}
            className="px-6 py-2 bg-gray-800 text-white rounded-xl font-semibold hover:bg-gray-700 transition-all duration-200 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Save Selected Classes ({selectedClasses.length} selected)
          </button>
        </div>
      </div>
    </div>
  );
}