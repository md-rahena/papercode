import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { CheckCircle, XCircle } from 'lucide-react';

interface PendingEnrollment {
  id: string;
  enrolled_at: string;
  status: string;
  student: {
    id: string;
    name: string;
    department: string;
    year: number;
  };
  course: {
    course_name: string;
    credits: number;
  };
}

export default function ApproveEnrollments() {
  const [pendingEnrollments, setPendingEnrollments] = useState<PendingEnrollment[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    loadPendingEnrollments();
  }, []);

  const loadPendingEnrollments = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('enrollments')
      .select(`
        id,
        status,
        enrolled_at,
        student:students (
          id,
          name,
          department,
          year
        ),
        course:courses (
          course_name,
          credits
        )
      `)
      .eq('status', 'pending')
      .order('enrolled_at', { ascending: true });

    if (!error && data) {
      setPendingEnrollments(data as unknown as PendingEnrollment[]);
    }
    setLoading(false);
  };

  const handleApprove = async (enrollmentId: string) => {
    const { error } = await supabase
      .from('enrollments')
      .update({ status: 'approved' })
      .eq('id', enrollmentId);

    if (error) {
      setMessage({ type: 'error', text: error.message });
    } else {
      setMessage({ type: 'success', text: 'Enrollment approved' });
      loadPendingEnrollments();
    }
  };

  const handleReject = async (enrollmentId: string) => {
    if (!confirm('Are you sure you want to reject this enrollment?')) return;

    const { error } = await supabase
      .from('enrollments')
      .update({ status: 'rejected' })
      .eq('id', enrollmentId);

    if (error) {
      setMessage({ type: 'error', text: error.message });
    } else {
      setMessage({ type: 'success', text: 'Enrollment rejected' });
      loadPendingEnrollments();
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading pending enrollments...</div>;
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Approve Enrollments</h2>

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

      {pendingEnrollments.length === 0 ? (
        <div className="text-center py-8 text-gray-500">No pending enrollment requests</div>
      ) : (
        <div className="space-y-4">
          {pendingEnrollments.map((enrollment) => (
            <div key={enrollment.id} className="bg-white border border-gray-200 rounded-lg p-4">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">{enrollment.student.name}</h3>
                  <p className="text-gray-600">{enrollment.student.department} - Year {enrollment.student.year}</p>
                </div>
                <span className="inline-block px-3 py-1 rounded-full text-sm font-medium bg-yellow-100 text-yellow-800">
                  Pending
                </span>
              </div>

              <div className="mb-4 p-3 bg-gray-50 rounded">
                <p className="font-medium text-gray-800">{enrollment.course.course_name}</p>
                <p className="text-sm text-gray-600">Credits: {enrollment.course.credits}</p>
                <p className="text-xs text-gray-500 mt-1">
                  Requested: {new Date(enrollment.enrolled_at).toLocaleDateString()}
                </p>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => handleApprove(enrollment.id)}
                  className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
                >
                  <CheckCircle className="w-4 h-4" />
                  Approve
                </button>
                <button
                  onClick={() => handleReject(enrollment.id)}
                  className="flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
                >
                  <XCircle className="w-4 h-4" />
                  Reject
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
