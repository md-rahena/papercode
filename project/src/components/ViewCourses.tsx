import { useState, useEffect } from 'react';
import { supabase, Course, Student } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { Plus, Clock } from 'lucide-react';

export default function ViewCourses() {
  const { user } = useAuth();
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [student, setStudent] = useState<Student | null>(null);
  const [enrolledCourseIds, setEnrolledCourseIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    loadData();
  }, [user]);

  const loadData = async () => {
    if (!user) return;

    const { data: studentData } = await supabase
      .from('students')
      .select('*')
      .eq('user_id', user.id)
      .maybeSingle();

    if (studentData) {
      setStudent(studentData);

      const { data: enrollmentsData } = await supabase
        .from('enrollments')
        .select('course_id')
        .eq('student_id', studentData.id);

      if (enrollmentsData) {
        setEnrolledCourseIds(new Set(enrollmentsData.map(e => e.course_id)));
      }
    }

    loadCourses();
  };

  const loadCourses = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('courses')
      .select('*')
      .order('course_name');

    if (!error && data) {
      setCourses(data);
    }
    setLoading(false);
  };

  const handleEnroll = async (courseId: string) => {
    if (!student) {
      setMessage({ type: 'error', text: 'Student profile not found. Please complete your profile first.' });
      return;
    }

    if (student.approval_status !== 'approved') {
      setMessage({ type: 'error', text: 'Your profile must be approved by an admin before you can enroll in courses.' });
      return;
    }

    const { error } = await supabase
      .from('enrollments')
      .insert([{ student_id: student.id, course_id: courseId, status: 'pending' }]);

    if (error) {
      setMessage({ type: 'error', text: error.message });
    } else {
      setMessage({ type: 'success', text: 'Enrollment request submitted! Waiting for admin approval.' });
      loadData();
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Available Courses</h2>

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

      {!student && (
        <div className="mb-4 bg-yellow-50 border border-yellow-200 text-yellow-800 px-4 py-3 rounded-lg">
          You need to complete your student profile to enroll in courses. Please go to your Profile section.
        </div>
      )}

      {student && student.approval_status === 'pending' && (
        <div className="mb-4 bg-yellow-50 border border-yellow-200 text-yellow-800 px-4 py-3 rounded-lg flex items-center gap-2">
          <Clock className="w-5 h-5" />
          Your profile is pending admin approval. You can browse courses but cannot enroll until approved.
        </div>
      )}

      {student && student.approval_status === 'rejected' && (
        <div className="mb-4 bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg">
          Your profile was not approved. Please update your profile information and resubmit.
        </div>
      )}

      {loading ? (
        <div className="text-center py-8">Loading courses...</div>
      ) : courses.length === 0 ? (
        <div className="text-center py-8 text-gray-500">No courses available</div>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {courses.map((course) => {
            const isEnrolled = enrolledCourseIds.has(course.id);
            return (
              <div key={course.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  {course.course_name}
                </h3>
                <div className="text-sm text-gray-600 mb-4">
                  <p>Credits: {course.credits}</p>
                  <p>Max Students: {course.max_students}</p>
                </div>
                {isEnrolled ? (
                  <div className="bg-green-50 text-green-700 px-4 py-2 rounded-lg text-center font-medium">
                    Enrolled
                  </div>
                ) : (
                  <button
                    onClick={() => handleEnroll(course.id)}
                    disabled={!student || student.approval_status !== 'approved'}
                    className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Plus className="w-4 h-4" />
                    {!student ? 'Complete Profile First' : student.approval_status !== 'approved' ? 'Awaiting Approval' : 'Enroll'}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
