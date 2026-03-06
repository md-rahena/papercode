import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { BookOpen, ListChecks, LogOut, User } from 'lucide-react';
import ViewCourses from '../components/ViewCourses';
import MyCourses from '../components/MyCourses';
import StudentProfileSetup from '../components/StudentProfileSetup';
import StudentEnrollmentRequests from '../components/StudentEnrollmentRequests';

type View = 'courses' | 'mycourses' | 'enrollments' | 'profile';

export default function StudentDashboard() {
  const { profile, signOut } = useAuth();
  const [currentView, setCurrentView] = useState<View>('profile');

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Student Dashboard</h1>
              <p className="text-sm text-gray-600">Welcome, {profile?.username}</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrentView('profile')}
                className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <User className="w-5 h-5" />
                Profile
              </button>
              <button
                onClick={() => signOut()}
                className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <LogOut className="w-5 h-5" />
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-4 gap-4 mb-8">
          <button
            onClick={() => setCurrentView('enrollments')}
            className={`p-6 rounded-lg shadow-md transition-all ${
              currentView === 'enrollments'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
          >
            <BookOpen className="w-8 h-8 mx-auto mb-2" />
            <h3 className="font-semibold text-lg">My Enrollments</h3>
          </button>

          <button
            onClick={() => setCurrentView('courses')}
            className={`p-6 rounded-lg shadow-md transition-all ${
              currentView === 'courses'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
          >
            <BookOpen className="w-8 h-8 mx-auto mb-2" />
            <h3 className="font-semibold text-lg">Available Courses</h3>
          </button>

          <button
            onClick={() => setCurrentView('mycourses')}
            className={`p-6 rounded-lg shadow-md transition-all ${
              currentView === 'mycourses'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
          >
            <ListChecks className="w-8 h-8 mx-auto mb-2" />
            <h3 className="font-semibold text-lg">My Courses</h3>
          </button>

          <button
            onClick={() => setCurrentView('profile')}
            className={`p-6 rounded-lg shadow-md transition-all ${
              currentView === 'profile'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
          >
            <User className="w-8 h-8 mx-auto mb-2" />
            <h3 className="font-semibold text-lg">Profile</h3>
          </button>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          {currentView === 'enrollments' && <StudentEnrollmentRequests />}
          {currentView === 'courses' && <ViewCourses />}
          {currentView === 'mycourses' && <MyCourses />}
          {currentView === 'profile' && <StudentProfileSetup />}
        </div>
      </div>
    </div>
  );
}
