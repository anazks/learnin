import React, { useState } from 'react';
import {
  UserIcon,
  ChartBarIcon,
  CheckCircleIcon,
  PencilIcon,
  ArrowLeftIcon,
  EnvelopeIcon,
  IdentificationIcon,
} from "@heroicons/react/24/outline";
import Navbar from '../../Component/NavBar/Navbar';

interface ViewClassDetailsProps {
  className?: string;
}

function ViewClassDetails({ className = "Class 5" }: ViewClassDetailsProps) {
  const [credentials, setCredentials] = useState({ email: '', password: '' });
  const [showCredentials, setShowCredentials] = useState(false);

  // Mock student data
  const students = [
    { id: 'ST001', name: 'John Doe', email: 'john.doe@school.com', score: 85, attendance: '95%' },
    { id: 'ST002', name: 'Jane Smith', email: 'jane.smith@school.com', score: 92, attendance: '98%' },
    { id: 'ST003', name: 'Mike Johnson', email: 'mike.johnson@school.com', score: 78, attendance: '88%' },
    { id: 'ST004', name: 'Sarah Wilson', email: 'sarah.wilson@school.com', score: 96, attendance: '100%' },
    { id: 'ST005', name: 'David Brown', email: 'david.brown@school.com', score: 81, attendance: '92%' },
  ];

  // Mock performance stats
  const performanceStats = [
    { icon: UserIcon, label: 'Total Students', value: students.length, color: 'text-blue-600' },
    { icon: ChartBarIcon, label: 'Average Score', value: '86.4%', color: 'text-green-600' },
    { icon: CheckCircleIcon, label: 'Attendance Rate', value: '94.6%', color: 'text-indigo-600' },
  ];

  const generateCredentials = () => {
    const randomPassword = Math.random().toString(36).slice(-8) + Math.random().toString(36).slice(-8).toUpperCase();
    setCredentials({
      email: `teacher-${className.replace(' ', '-').toLowerCase()}@school.com`,
      password: randomPassword,
    });
    setShowCredentials(true);
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6">
        <div className="max-w-7xl mx-auto bg-white rounded-2xl p-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <button className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:text-gray-900 transition-colors duration-200 rounded-lg hover:bg-gray-100">
              <ArrowLeftIcon className="h-5 w-5" />
              <span>Back to Dashboard</span>
            </button>
            <h1 className="text-4xl font-bold text-gray-900 flex-1 text-center">{className}</h1>
            <div className="w-32" /> {/* Spacer for symmetry */}
          </div>
          <p className="text-gray-600 text-center mb-8 font-medium">Class Details & Performance Overview</p>

          {/* Credentials Section */}
          <section className="mb-8 p-6 bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl border border-gray-200">
            <div className="flex items-center space-x-3 mb-4">
              <EnvelopeIcon className="h-6 w-6 text-gray-500 flex-shrink-0" />
              <h2 className="text-2xl font-semibold text-gray-900">Class Credentials</h2>
            </div>
            <button
              onClick={generateCredentials}
              className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-indigo-500 to-indigo-600 text-white rounded-xl font-semibold hover:from-indigo-600 hover:to-indigo-700 transition-all duration-200 shadow-sm hover:shadow-md"
            >
              <PencilIcon className="h-5 w-5 flex-shrink-0" />
              <span>Generate Credentials</span>
            </button>
            {showCredentials && (
              <div className="mt-6 p-5 bg-white rounded-xl border border-gray-300 animate-in fade-in duration-300">
                <div className="flex items-center space-x-3 mb-4">
                  <IdentificationIcon className="h-5 w-5 text-indigo-500 flex-shrink-0" />
                  <span className="font-medium text-gray-700">Teacher Login Details</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <label className="block text-gray-600 mb-1 font-medium">Email</label>
                    <input
                      type="email"
                      value={credentials.email}
                      readOnly
                      className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-600 mb-1 font-medium">Password</label>
                    <input
                      type="password"
                      value={credentials.password}
                      readOnly
                      className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                  </div>
                </div>
              </div>
            )}
          </section>

          {/* Performance Dashboard */}
          <section className="mb-8">
            <div className="flex items-center space-x-3 mb-6">
              <ChartBarIcon className="h-6 w-6 text-gray-500 flex-shrink-0" />
              <h2 className="text-2xl font-semibold text-gray-900">Class Performance</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {performanceStats.map((stat, index) => (
                <div 
                  key={index} 
                  className="text-center p-6 bg-white rounded-xl border border-gray-200 hover:border-gray-300 transition-all duration-200 animate-in slide-in-from-bottom-2 delay-100"
                >
                  <stat.icon className={`h-12 w-12 mx-auto mb-4 ${stat.color}`} />
                  <p className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</p>
                  <p className="text-gray-600 font-medium">{stat.label}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Students List */}
          <section>
            <div className="flex items-center space-x-3 mb-6">
              <UserIcon className="h-6 w-6 text-gray-500 flex-shrink-0" />
              <h2 className="text-2xl font-semibold text-gray-900">Students Details</h2>
            </div>
            <div className="overflow-x-auto rounded-xl border border-gray-200">
              <table className="w-full bg-white divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">ID</th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Name</th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Email</th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Score</th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Attendance</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {students.map((student, index) => (
                    <tr key={index} className="hover:bg-gray-50 transition-colors duration-200">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{student.id}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{student.name}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{student.email}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-green-600">{student.score}%</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-indigo-600">{student.attendance}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}

export default ViewClassDetails;