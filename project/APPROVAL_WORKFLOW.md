# Student-Admin Approval Workflow

This system now implements a complete approval workflow connecting students and admins.

## Student Registration & Approval Flow

### For Students:

1. **Sign Up**
   - Create an account with username, email, and password
   - Select "Student" as role

2. **Complete Profile**
   - After login, go to Profile section (default view)
   - Fill out required information:
     - Full Name
     - Student ID Number (unique identifier)
     - Gmail ID (institutional email)
     - Department
     - Year (1-4)
   - Submit profile for admin approval
   - Status: **Pending**

3. **Wait for Approval**
   - Students can browse courses but cannot enroll
   - Clear status indicators show approval state
   - Students can view available courses and their details

4. **After Approval**
   - Once admin approves, status changes to **Approved**
   - Students can now request enrollment in courses
   - All enrollment requests require admin approval

5. **Browse & Enroll**
   - View all available courses
   - Click "Enroll" to request enrollment
   - Enrollment status: **Pending** (waiting for admin)
   - Once admin approves enrollment: **Approved**
   - Students can view approved courses in "My Courses"

### For Admins:

1. **Approve Student Profiles**
   - Navigate to "Approve Students" (default admin view)
   - View all pending student registrations
   - Review student information:
     - Name
     - Student ID Number
     - Gmail ID
     - Department
     - Year
   - Actions:
     - **Approve**: Grant student access to enroll
     - **Reject**: Deny profile (student can resubmit)
   - Filter by status: Pending, Approved, Rejected, or All

2. **Approve Course Enrollments**
   - Navigate to "Approve Enrollments"
   - View all pending enrollment requests
   - See student details and requested course
   - Actions:
     - **Approve**: Confirm student enrollment
     - **Reject**: Deny enrollment request

3. **Manage Students**
   - View all students regardless of approval status
   - Can still manually add students if needed
   - Edit student information
   - Remove students from system

4. **View Student Details**
   - See comprehensive student information
   - View all enrollments (pending, approved, rejected)
   - Track student progress and course load

5. **Manage Courses**
   - Create, edit, and delete courses
   - Set course capacity and credits
   - View enrollment statistics

6. **View All Enrollments**
   - Complete overview of all course enrollments
   - Filter and manage enrollment records
   - Manual enrollment if needed

## Approval Statuses

### Student Profile Status:
- **Pending**: Waiting for admin review
- **Approved**: Can request course enrollments
- **Rejected**: Need to update profile and resubmit

### Enrollment Status:
- **Pending**: Waiting for admin approval
- **Approved**: Successfully enrolled in course
- **Rejected**: Enrollment denied by admin

## Key Features

1. **Two-Level Approval System**
   - Profile approval: Students must be approved before enrolling
   - Enrollment approval: Each course enrollment needs approval

2. **Clear Status Indicators**
   - Color-coded badges (Yellow=Pending, Green=Approved, Red=Rejected)
   - Icons for visual clarity
   - Detailed messages explaining current state

3. **Student Autonomy**
   - Students fill out their own profiles
   - Students request enrollments themselves
   - Can update profile if rejected

4. **Admin Control**
   - Full oversight of student registrations
   - Control over course enrollments
   - Can filter by status for efficient management

5. **Data Validation**
   - Unique student ID numbers
   - Email validation
   - Required field enforcement

## Security

- Row Level Security (RLS) enforces data access
- Students can only see their own data
- Admins can view and manage all students
- Enrollment restrictions prevent unauthorized access
- Approved students only can request enrollments

## User Experience

### Student Journey:
1. Sign up → 2. Complete profile → 3. Wait for approval → 4. Browse courses → 5. Request enrollment → 6. Wait for enrollment approval → 7. Access enrolled courses

### Admin Journey:
1. Review student profiles → 2. Approve/Reject profiles → 3. Review enrollment requests → 4. Approve/Reject enrollments → 5. Monitor system

## Benefits

- **Controlled Access**: Only verified students can enroll
- **Quality Assurance**: Admin reviews all registrations
- **Transparency**: Clear status at every step
- **Accountability**: Tracking of who approved what and when
- **Flexibility**: Students can update info if rejected
- **Scalability**: Efficient filtering and batch processing
