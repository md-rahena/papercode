import { GraduationCap, BookOpen, Users, Award } from 'lucide-react';

interface HomeProps {
  onGetStarted: () => void;
}

export default function Home({ onGetStarted }: HomeProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-6">
            <GraduationCap className="w-16 h-16 text-blue-600" />
          </div>
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            Student Academic Management System
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            A comprehensive platform for managing students, courses, and enrollments efficiently
          </p>
          <button
            onClick={onGetStarted}
            className="bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg"
          >
            Get Started
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="bg-white p-8 rounded-lg shadow-md">
            <div className="flex justify-center mb-4">
              <Users className="w-12 h-12 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-3 text-center">
              Student Management
            </h3>
            <p className="text-gray-600 text-center">
              Efficiently manage student records, departments, and academic information
            </p>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-md">
            <div className="flex justify-center mb-4">
              <BookOpen className="w-12 h-12 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-3 text-center">
              Course Management
            </h3>
            <p className="text-gray-600 text-center">
              Create and organize courses with credit hours and enrollment limits
            </p>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-md">
            <div className="flex justify-center mb-4">
              <Award className="w-12 h-12 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-3 text-center">
              Enrollment System
            </h3>
            <p className="text-gray-600 text-center">
              Simple and intuitive course enrollment process for students
            </p>
          </div>
        </div>

        <div className="mt-16 bg-white p-8 rounded-lg shadow-md max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">About the System</h2>
          <p className="text-gray-600 mb-4">
            Our Student Academic Management System provides a complete solution for educational institutions
            to manage their academic operations. The system features role-based access control with dedicated
            interfaces for administrators and students.
          </p>
          <div className="grid md:grid-cols-2 gap-6 mt-6">
            <div>
              <h4 className="font-semibold text-gray-800 mb-2">For Administrators</h4>
              <ul className="text-gray-600 space-y-1">
                <li>• Manage student records</li>
                <li>• Create and update courses</li>
                <li>• View all enrollments</li>
                <li>• Generate reports</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-800 mb-2">For Students</h4>
              <ul className="text-gray-600 space-y-1">
                <li>• Browse available courses</li>
                <li>• Enroll in courses</li>
                <li>• View enrolled courses</li>
                <li>• Track academic progress</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
