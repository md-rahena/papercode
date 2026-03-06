import { useState, useEffect } from 'react';
import { supabase, Student, Course } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { Plus, X } from 'lucide-react';

interface EnrollmentRequest {
  id: string;
  status: string;
  enrolled_at: string;
  course: {
    id: string;
    course_name: string;
    credits: number;
  };
}

export default function StudentEnrollmentRequests() {
  const { user } = useAuth();
  const [student, setStudent] = useState<Student | null>(null);
  const [enrollments, setEnrollments] = useState<EnrollmentRequest[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState('');
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    loadData();
  }, [user]);

  const loadData = async () => {
    if (!user) return;

    setLoading(true);

    const [studentRes, enrollmentsRes, coursesRes] = await Promise.all([
      supabase.from('students').select('*').eq('user_id', user.id).maybeSingle(),
      supabase
        .from('enrollments')
        .select(`
          id,
          status,
          enrolled_at,
          course:courses (
            id,
            course_name,
            credits
          )
        `)
        .eq('student_id', user.id),
      supabase.from('courses').select('*'),
    ]);

    if (!studentRes.error && studentRes.data) {
      setStudent(studentRes.data);
    }

    if (!enrollmentsRes.error && enrollmentsRes.data) {
      setEnrollments(enrollmentsRes.data as unknown as EnrollmentRequest[]);
    }

    if (!coursesRes.error && coursesRes.data) {
      setCourses(coursesRes.data);
    }

    setLoading(false);
  };

  const handleRequestEnrollment = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!student || !selectedCourse) {
      setMessage({ type: 'error', text: 'Please select a course' });
      return;
    }

    const { error } = await supabase
      .from('enrollments')
      .insert([{
        student_id: student.id,
        course_id: selectedCourse,
        status: 'pending',
      }]);

    if (error) {
      setMessage({ type: 'error', text: error.message });
    } else {
      setMessage({ type: 'success', text: 'Enrollment request sent. Waiting for admin approval.' });
      setSelectedCourse('');
      setShowForm(false);
      loadData();
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading enrollments...</div>;
  }

  if (!student) {
    return (
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 text-center">
        <p className="text-blue-800">You need to have a student profile to enroll in courses. Please contact your administrator.</p>
      </div>
    );
  }

  const availableCourses = courses.filter(
    (course) => !enrollments.some((e) => e.course.id === course.id)
  );

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">My Enrollments</h2>
        {availableCourses.length > 0 && (
          <button
            onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            {showForm ? <X className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
            {showForm ? 'Cancel' : 'Request Enrollment'}
          </button>
        )}
      </div>

      {message.text && (
        <div
          className={`mb-4 p-3 rounded-lg ${
            message.type === 'success'
              ? 'bg-green-50 text-green-700 border border-green-200'
              : 'bg-red-50 text-red-700 border border-red-200'
          }`}
        >
          {message.text}
        </div>
      )}

      {showForm && availableCourses.length > 0 && (
        <div className="bg-gray-50 p-6 rounded-lg mb-6">
          <h3 className="text-lg font-semibold mb-4">Request Enrollment</h3>
          <form onSubmit={handleRequestEnrollment} className="space-y-4">
            <div>
              <label className="block text-gray-700 font-medium mb-2">Select a Course</label>
              <select
                value={selectedCourse}
                onChange={(e) => setSelectedCourse(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              >
                <option value="">Choose a course</option>
                {availableCourses.map((course) => (
                  <option key={course.id} value={course.id}>
                    {course.course_name} ({course.credits} credits)
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Request Enrollment
            </button>
          </form>
        </div>
      )}

      {enrollments.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          No enrollment requests yet.
        </div>
      ) : (
        <div className="space-y-4">
          {enrollments.map((enrollment) => (
            <div
              key={enrollment.id}
              className={`p-4 rounded-lg border ${
                enrollment.status === 'approved'
                  ? 'bg-green-50 border-green-200'
                  : enrollment.status === 'rejected'
                    ? 'bg-red-50 border-red-200'
                    : 'bg-yellow-50 border-yellow-200'
              }`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold text-gray-800">{enrollment.course.course_name}</h3>
                  <p className="text-gray-600">Credits: {enrollment.course.credits}</p>
                  <p className="text-sm text-gray-500 mt-2">
                    Requested: {new Date(enrollment.enrolled_at).toLocaleDateString()}
                  </p>
                </div>
                <div className="text-right">
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                      enrollment.status === 'approved'
                        ? 'bg-green-200 text-green-800'
                        : enrollment.status === 'rejected'
                          ? 'bg-red-200 text-red-800'
                          : 'bg-yellow-200 text-yellow-800'
                    }`}
                  >
                    {enrollment.status.charAt(0).toUpperCase() + enrollment.status.slice(1)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
