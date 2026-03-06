import { useState, useEffect } from 'react';
import { supabase, Student } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { CheckCircle, Clock, XCircle, AlertCircle } from 'lucide-react';

export default function StudentProfileSetup() {
  const { user } = useAuth();
  const [student, setStudent] = useState<Student | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [formData, setFormData] = useState({
    name: '',
    student_id_number: '',
    gmail_id: '',
    department: '',
    year: 1,
  });

  useEffect(() => {
    loadStudentProfile();
  }, [user]);

  const loadStudentProfile = async () => {
    if (!user) return;

    setLoading(true);
    const { data, error } = await supabase
      .from('students')
      .select('*')
      .eq('user_id', user.id)
      .maybeSingle();

    if (!error && data) {
      setStudent(data);
      setFormData({
        name: data.name || '',
        student_id_number: data.student_id_number || '',
        gmail_id: data.gmail_id || '',
        department: data.department || '',
        year: data.year || 1,
      });
    }
    setLoading(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setMessage({ type: '', text: '' });

    if (!user) return;

    if (student) {
      const { error } = await supabase
        .from('students')
        .update(formData)
        .eq('id', student.id);

      if (error) {
        setMessage({ type: 'error', text: error.message });
      } else {
        setMessage({ type: 'success', text: 'Profile updated successfully' });
        loadStudentProfile();
      }
    } else {
      const { error } = await supabase
        .from('students')
        .insert([{
          ...formData,
          user_id: user.id,
          approval_status: 'pending',
        }]);

      if (error) {
        setMessage({ type: 'error', text: error.message });
      } else {
        setMessage({ type: 'success', text: 'Profile submitted for approval. Please wait for admin approval.' });
        loadStudentProfile();
      }
    }

    setSubmitting(false);
  };

  if (loading) {
    return <div className="text-center py-8">Loading profile...</div>;
  }

  if (student) {
    return (
      <div className="max-w-2xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Student Profile</h2>

        <div className="mb-6">
          {student.approval_status === 'pending' && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 flex items-start gap-3">
              <Clock className="w-5 h-5 text-yellow-600 mt-0.5" />
              <div>
                <h3 className="font-semibold text-yellow-800">Approval Pending</h3>
                <p className="text-yellow-700 text-sm">Your profile is waiting for admin approval. You'll be able to enroll in courses once approved.</p>
              </div>
            </div>
          )}

          {student.approval_status === 'approved' && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
              <div>
                <h3 className="font-semibold text-green-800">Profile Approved</h3>
                <p className="text-green-700 text-sm">Your profile has been approved. You can now enroll in courses.</p>
              </div>
            </div>
          )}

          {student.approval_status === 'rejected' && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3">
              <XCircle className="w-5 h-5 text-red-600 mt-0.5" />
              <div>
                <h3 className="font-semibold text-red-800">Profile Rejected</h3>
                <p className="text-red-700 text-sm">Your profile was not approved. Please update your information and resubmit.</p>
              </div>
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

        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-gray-700 font-medium mb-2">Full Name *</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
                disabled={student.approval_status === 'approved'}
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">Student ID Number *</label>
              <input
                type="text"
                value={formData.student_id_number}
                onChange={(e) => setFormData({ ...formData, student_id_number: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
                disabled={student.approval_status === 'approved'}
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">Gmail ID *</label>
              <input
                type="email"
                value={formData.gmail_id}
                onChange={(e) => setFormData({ ...formData, gmail_id: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
                disabled={student.approval_status === 'approved'}
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">Department *</label>
              <input
                type="text"
                value={formData.department}
                onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
                disabled={student.approval_status === 'approved'}
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">Year *</label>
              <select
                value={formData.year}
                onChange={(e) => setFormData({ ...formData, year: parseInt(e.target.value) })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                disabled={student.approval_status === 'approved'}
              >
                {[1, 2, 3, 4].map((year) => (
                  <option key={year} value={year}>
                    Year {year}
                  </option>
                ))}
              </select>
            </div>

            {student.approval_status !== 'approved' && (
              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {submitting ? 'Submitting...' : 'Update Profile'}
              </button>
            )}
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Complete Your Student Profile</h2>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6 flex items-start gap-3">
        <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5" />
        <div>
          <h3 className="font-semibold text-blue-800">Profile Setup Required</h3>
          <p className="text-blue-700 text-sm">Please complete your student profile. Your profile will be reviewed by an admin before you can enroll in courses.</p>
        </div>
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

      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-gray-700 font-medium mb-2">Full Name *</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
              placeholder="Enter your full name"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">Student ID Number *</label>
            <input
              type="text"
              value={formData.student_id_number}
              onChange={(e) => setFormData({ ...formData, student_id_number: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
              placeholder="e.g., STU2024001"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">Gmail ID *</label>
            <input
              type="email"
              value={formData.gmail_id}
              onChange={(e) => setFormData({ ...formData, gmail_id: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
              placeholder="your.email@gmail.com"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">Department *</label>
            <input
              type="text"
              value={formData.department}
              onChange={(e) => setFormData({ ...formData, department: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
              placeholder="e.g., Computer Science"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">Year *</label>
            <select
              value={formData.year}
              onChange={(e) => setFormData({ ...formData, year: parseInt(e.target.value) })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {[1, 2, 3, 4].map((year) => (
                <option key={year} value={year}>
                  Year {year}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {submitting ? 'Submitting...' : 'Submit for Approval'}
          </button>
        </form>
      </div>
    </div>
  );
}
