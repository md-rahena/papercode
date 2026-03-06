import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Users, BookOpen, ListChecks, LogOut, CheckCircle, Eye, UserCheck } from 'lucide-react';
import ManageStudents from '../components/ManageStudents';
import ManageCourses from '../components/ManageCourses';
import ViewEnrollments from '../components/ViewEnrollments';
import ApproveEnrollments from '../components/ApproveEnrollments';
import ViewStudentDetails from '../components/ViewStudentDetails';
import ApproveStudents from '../components/ApproveStudents';

type View = 'students' | 'courses' | 'enrollments' | 'approve' | 'view' | 'approveStudents';

export default function AdminDashboard() {
  const { profile, signOut } = useAuth();
  const [currentView, setCurrentView] = useState<View>('approveStudents');

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Admin Dashboard</h1>
              <p className="text-sm text-gray-600">Welcome, {profile?.username}</p>
            </div>
            <button
              onClick={() => signOut()}
              className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <LogOut className="w-5 h-5" />
              Sign Out
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-3 gap-4 mb-8">
          <button
            onClick={() => setCurrentView('approveStudents')}
            className={`p-6 rounded-lg shadow-md transition-all ${
              currentView === 'approveStudents'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
          >
            <UserCheck className="w-8 h-8 mx-auto mb-2" />
            <h3 className="font-semibold text-lg">Approve Students</h3>
          </button>

          <button
            onClick={() => setCurrentView('approve')}
            className={`p-6 rounded-lg shadow-md transition-all ${
              currentView === 'approve'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
          >
            <CheckCircle className="w-8 h-8 mx-auto mb-2" />
            <h3 className="font-semibold text-lg">Approve Enrollments</h3>
          </button>

          <button
            onClick={() => setCurrentView('view')}
            className={`p-6 rounded-lg shadow-md transition-all ${
              currentView === 'view'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
          >
            <Eye className="w-8 h-8 mx-auto mb-2" />
            <h3 className="font-semibold text-lg">View Students</h3>
          </button>

          <button
            onClick={() => setCurrentView('students')}
            className={`p-6 rounded-lg shadow-md transition-all ${
              currentView === 'students'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
          >
            <Users className="w-8 h-8 mx-auto mb-2" />
            <h3 className="font-semibold text-lg">Manage Students</h3>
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
            <h3 className="font-semibold text-lg">Manage Courses</h3>
          </button>

          <button
            onClick={() => setCurrentView('enrollments')}
            className={`p-6 rounded-lg shadow-md transition-all ${
              currentView === 'enrollments'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
          >
            <ListChecks className="w-8 h-8 mx-auto mb-2" />
            <h3 className="font-semibold text-lg">View Enrollments</h3>
          </button>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          {currentView === 'approveStudents' && <ApproveStudents />}
          {currentView === 'approve' && <ApproveEnrollments />}
          {currentView === 'view' && <ViewStudentDetails />}
          {currentView === 'students' && <ManageStudents />}
          {currentView === 'courses' && <ManageCourses />}
          {currentView === 'enrollments' && <ViewEnrollments />}
        </div>
      </div>
    </div>
  );
}
