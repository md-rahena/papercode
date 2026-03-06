import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { Trash2 } from 'lucide-react';

interface EnrollmentWithCourse {
  id: string;
  enrolled_at: string;
  course: {
    course_name: string;
    credits: number;
  };
}

export default function MyCourses() {
  const { user } = useAuth();
  const [enrollments, setEnrollments] = useState<EnrollmentWithCourse[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [studentId, setStudentId] = useState<string | null>(null);

  useEffect(() => {
    loadData();
  }, [user]);

  const loadData = async () => {
    if (!user) return;

    const { data: studentData } = await supabase
      .from('students')
      .select('id')
      .eq('user_id', user.id)
      .maybeSingle();

    if (studentData) {
      setStudentId(studentData.id);
      loadEnrollments(studentData.id);
    } else {
      setLoading(false);
    }
  };

  const loadEnrollments = async (studentId: string) => {
    setLoading(true);
    const { data, error } = await supabase
      .from('enrollments')
      .select(`
        id,
        enrolled_at,
        course:courses (
          course_name,
          credits
        )
      `)
      .eq('student_id', studentId)
      .order('enrolled_at', { ascending: false });

    if (!error && data) {
      setEnrollments(data as unknown as EnrollmentWithCourse[]);
    }
    setLoading(false);
  };

  const handleUnenroll = async (enrollmentId: string) => {
    if (confirm('Are you sure you want to unenroll from this course?')) {
      const { error } = await supabase
        .from('enrollments')
        .delete()
        .eq('id', enrollmentId);

      if (error) {
        setMessage({ type: 'error', text: error.message });
      } else {
        setMessage({ type: 'success', text: 'Successfully unenrolled from course' });
        if (studentId) {
          loadEnrollments(studentId);
        }
      }
    }
  };

  const totalCredits = enrollments.reduce((sum, enrollment) => sum + enrollment.course.credits, 0);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">My Courses</h2>
        {enrollments.length > 0 && (
          <div className="bg-blue-50 px-4 py-2 rounded-lg">
            <span className="text-blue-800 font-semibold">
              Total Credits: {totalCredits}
            </span>
          </div>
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

      {!studentId ? (
        <div className="text-center py-8 bg-yellow-50 border border-yellow-200 text-yellow-800 rounded-lg">
          You need to have a student profile to view courses. Please contact your administrator.
        </div>
      ) : loading ? (
        <div className="text-center py-8">Loading your courses...</div>
      ) : enrollments.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          You are not enrolled in any courses yet. Visit the Available Courses section to enroll.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-100">
                <th className="px-4 py-3 text-left font-semibold text-gray-700">Course Name</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700">Credits</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700">Enrolled Date</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {enrollments.map((enrollment) => (
                <tr key={enrollment.id} className="border-b hover:bg-gray-50">
                  <td className="px-4 py-3">{enrollment.course.course_name}</td>
                  <td className="px-4 py-3">{enrollment.course.credits}</td>
                  <td className="px-4 py-3">
                    {new Date(enrollment.enrolled_at).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => handleUnenroll(enrollment.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
