import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

interface StudentDetail {
  id: string;
  name: string;
  department: string;
  year: number;
  user_id: string;
  created_at: string;
}

interface StudentWithEnrollments extends StudentDetail {
  email?: string;
  enrollments?: Array<{
    course_name: string;
    credits: number;
    status: string;
  }>;
}

export default function ViewStudentDetails() {
  const [students, setStudents] = useState<StudentWithEnrollments[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedStudent, setSelectedStudent] = useState<StudentWithEnrollments | null>(null);

  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('students')
      .select('*')
      .order('name', { ascending: true });

    if (!error && data) {
      const studentsWithDetails = await Promise.all(
        data.map(async (student) => {
          const { data: enrollData } = await supabase
            .from('enrollments')
            .select(`
              course:courses (
                course_name,
                credits
              ),
              status
            `)
            .eq('student_id', student.id);

          const { data: userData } = await supabase.auth.admin.getUserById(student.user_id);

          return {
            ...student,
            email: userData?.user?.email || 'N/A',
            enrollments: enrollData?.map((e: any) => ({
              course_name: e.course?.course_name || 'N/A',
              credits: e.course?.credits || 0,
              status: e.status,
            })) || [],
          };
        })
      );
      setStudents(studentsWithDetails);
    }
    setLoading(false);
  };

  if (loading) {
    return <div className="text-center py-8">Loading students...</div>;
  }

  if (selectedStudent) {
    return (
      <div>
        <button
          onClick={() => setSelectedStudent(null)}
          className="mb-6 text-blue-600 hover:text-blue-800 font-medium"
        >
          Back to Students List
        </button>

        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">{selectedStudent.name}</h2>

          <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Personal Information</h3>
            <div className="space-y-3">
              <div>
                <label className="text-gray-600 font-medium">Email</label>
                <p className="text-gray-800">{selectedStudent.email}</p>
              </div>
              <div>
                <label className="text-gray-600 font-medium">Department</label>
                <p className="text-gray-800">{selectedStudent.department}</p>
              </div>
              <div>
                <label className="text-gray-600 font-medium">Year</label>
                <p className="text-gray-800">Year {selectedStudent.year}</p>
              </div>
              <div>
                <label className="text-gray-600 font-medium">Member Since</label>
                <p className="text-gray-800">{new Date(selectedStudent.created_at).toLocaleDateString()}</p>
              </div>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Enrolled Courses</h3>
            {selectedStudent.enrollments && selectedStudent.enrollments.length > 0 ? (
              <div className="space-y-3">
                {selectedStudent.enrollments.map((enrollment, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium text-gray-800">{enrollment.course_name}</p>
                      <p className="text-sm text-gray-600">Credits: {enrollment.credits}</p>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        enrollment.status === 'approved'
                          ? 'bg-green-100 text-green-800'
                          : enrollment.status === 'pending'
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-red-100 text-red-800'
                      }`}
                    >
                      {enrollment.status.charAt(0).toUpperCase() + enrollment.status.slice(1)}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500">No enrollments yet</p>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">View Student Details</h2>

      {students.length === 0 ? (
        <div className="text-center py-8 text-gray-500">No students found</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {students.map((student) => (
            <button
              key={student.id}
              onClick={() => setSelectedStudent(student)}
              className="text-left p-4 bg-white border border-gray-200 rounded-lg hover:shadow-lg transition-shadow"
            >
              <h3 className="font-semibold text-gray-800">{student.name}</h3>
              <p className="text-sm text-gray-600">{student.department}</p>
              <p className="text-sm text-gray-500">Year {student.year}</p>
              <p className="text-xs text-gray-500 mt-2">{student.email}</p>
              <div className="mt-3 text-xs text-blue-600 font-medium">View Details →</div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
