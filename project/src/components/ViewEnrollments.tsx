import { useState, useEffect } from 'react';
import { supabase, Student, Course } from '../lib/supabase';
import { Plus, X, Trash2 } from 'lucide-react';

interface EnrollmentWithDetails {
  id: string;
  enrolled_at: string;
  student: {
    id: string;
    name: string;
    department: string;
    year: number;
  };
  course: {
    id: string;
    course_name: string;
    credits: number;
  };
}

export default function ViewEnrollments() {
  const [enrollments, setEnrollments] = useState<EnrollmentWithDetails[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [students, setStudents] = useState<Student[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [formLoading, setFormLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [formData, setFormData] = useState({
    student_id: '',
    course_id: '',
  });

  useEffect(() => {
    loadEnrollments();
    if (showForm) {
      loadStudentsAndCourses();
    }
  }, [showForm]);

  const loadEnrollments = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('enrollments')
      .select(`
        id,
        enrolled_at,
        student:students (
          id,
          name,
          department,
          year
        ),
        course:courses (
          id,
          course_name,
          credits
        )
      `)
      .order('enrolled_at', { ascending: false });

    if (!error && data) {
      setEnrollments(data as unknown as EnrollmentWithDetails[]);
    }
    setLoading(false);
  };

  const loadStudentsAndCourses = async () => {
    setFormLoading(true);
    const [studentRes, courseRes] = await Promise.all([
      supabase.from('students').select('*'),
      supabase.from('courses').select('*'),
    ]);

    if (!studentRes.error && studentRes.data) {
      setStudents(studentRes.data);
    }
    if (!courseRes.error && courseRes.data) {
      setCourses(courseRes.data);
    }
    setFormLoading(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.student_id || !formData.course_id) {
      setMessage({ type: 'error', text: 'Please select both student and course' });
      return;
    }

    const { error } = await supabase
      .from('enrollments')
      .insert([{
        student_id: formData.student_id,
        course_id: formData.course_id,
      }]);

    if (error) {
      setMessage({ type: 'error', text: error.message });
    } else {
      setMessage({ type: 'success', text: 'Student enrolled successfully' });
      setFormData({ student_id: '', course_id: '' });
      setShowForm(false);
      loadEnrollments();
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to remove this enrollment?')) {
      const { error } = await supabase
        .from('enrollments')
        .delete()
        .eq('id', id);

      if (error) {
        setMessage({ type: 'error', text: error.message });
      } else {
        setMessage({ type: 'success', text: 'Enrollment removed successfully' });
        loadEnrollments();
      }
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Manage Enrollments</h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          {showForm ? <X className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
          {showForm ? 'Cancel' : 'Enroll Student'}
        </button>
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

      {showForm && (
        <div className="bg-gray-50 p-6 rounded-lg mb-6">
          <h3 className="text-lg font-semibold mb-4">Enroll Student in Course</h3>
          {formLoading ? (
            <div className="text-center py-4">Loading options...</div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-gray-700 font-medium mb-2">Student</label>
                <select
                  value={formData.student_id}
                  onChange={(e) => setFormData({ ...formData, student_id: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                >
                  <option value="">Select a student</option>
                  {students.map((student) => (
                    <option key={student.id} value={student.id}>
                      {student.name} ({student.department})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">Course</label>
                <select
                  value={formData.course_id}
                  onChange={(e) => setFormData({ ...formData, course_id: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                >
                  <option value="">Select a course</option>
                  {courses.map((course) => (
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
                Enroll Student
              </button>
            </form>
          )}
        </div>
      )}

      {loading ? (
        <div className="text-center py-8">Loading enrollments...</div>
      ) : enrollments.length === 0 ? (
        <div className="text-center py-8 text-gray-500">No enrollments found</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-100">
                <th className="px-4 py-3 text-left font-semibold text-gray-700">Student Name</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700">Department</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700">Year</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700">Course</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700">Credits</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700">Enrolled Date</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {enrollments.map((enrollment) => (
                <tr key={enrollment.id} className="border-b hover:bg-gray-50">
                  <td className="px-4 py-3">{enrollment.student.name}</td>
                  <td className="px-4 py-3">{enrollment.student.department}</td>
                  <td className="px-4 py-3">Year {enrollment.student.year}</td>
                  <td className="px-4 py-3">{enrollment.course.course_name}</td>
                  <td className="px-4 py-3">{enrollment.course.credits}</td>
                  <td className="px-4 py-3">
                    {new Date(enrollment.enrolled_at).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => handleDelete(enrollment.id)}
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
