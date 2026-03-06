# Student Academic Management System - Setup & Usage Guide

## Issues Fixed

The authentication system has been updated to handle errors better. The previous issue was orphaned test users in the database. These have been cleaned up.

---

## Getting Started

### Step 1: Create Your Admin Account

1. Click "Get Started" on the home page
2. Click "Don't have an account? Sign Up"
3. Fill in the form:
   - **Username**: Any unique name (e.g., `admin1`, `manager`)
   - **Email**: Use any valid email (e.g., `admin@example.com`)
   - **Password**: At least 6 characters
   - **Role**: Select `Admin`
4. Click "Sign Up"
5. After success, you'll be redirected to login. Sign in with your credentials.

### Step 2: Add Students (Admin Only)

1. In Admin Dashboard, click "Manage Students"
2. Click "Add Student" button
3. Fill in:
   - **Name**: Student's full name
   - **Department**: e.g., Computer Science, Engineering
   - **Year**: 1, 2, 3, or 4
4. Click "Add Student"

You can edit or delete students using the action buttons.

### Step 3: Add Courses (Admin Only)

1. Click "Manage Courses" in Admin Dashboard
2. Click "Add Course" button
3. Fill in:
   - **Course Name**: e.g., "Data Structures"
   - **Credits**: 1-6
   - **Max Students**: Maximum enrollment capacity
4. Click "Add Course"

### Step 4: View Enrollments (Admin Only)

1. Click "View Enrollments" to see all student course registrations
2. Shows student name, department, year, course, credits, and enrollment date

---

## Student Account Usage

### Create a Student Account

1. From login page, click "Don't have an account? Sign Up"
2. Fill in:
   - **Username**: Any unique username
   - **Email**: Unique email address
   - **Password**: At least 6 characters
   - **Role**: Select `Student`
3. Sign up and sign in

### Browse & Enroll in Courses

1. After login, you'll see "Student Dashboard"
2. Click "Available Courses" tab
3. View all courses with credits and max students
4. Click "Enroll" button to register for a course
5. Once enrolled, the button changes to "Enrolled" (green)

### View Your Courses

1. Click "My Courses" tab in Student Dashboard
2. See all your enrolled courses
3. View total credits for all your courses
4. Click trash icon to unenroll from a course

---

## Login Methods

You can log in using **either**:
- Your **username** (if you set one during signup)
- Your **email** address

Both methods work with your password.

---

## Troubleshooting

### "Email is already registered"
- This means the email was used before but not properly set up
- **Solution**: Use a different email address for signup

### "Username already exists"
- The username is taken
- **Solution**: Choose a different username

### "Invalid username or password"
- Username not found OR password is incorrect
- **Solution**:
  - Verify you're using a registered username
  - Check your password (case-sensitive)
  - Try logging in with email instead

### Can't enroll in courses
- You need a student profile created by admin first
- **Solution**: Contact your administrator to create your student record

---

## User Roles & Permissions

### Admin
- Create, edit, delete students
- Create, edit, delete courses
- View all enrollments system-wide

### Student
- View all available courses
- Enroll in courses
- View their own enrollments
- Unenroll from courses

---

## Best Practices

1. **Admin Setup First**: Always create your admin account before adding students
2. **Create Courses**: Add courses before students try to enroll
3. **Add Student Records**: Admin must create student records for enrollment to work
4. **Unique Usernames & Emails**: Each username and email must be unique across the system
5. **Password Security**: Use strong passwords (6+ characters recommended)

---

## Quick Start Example

### For Testing:

1. **Admin Account**
   - Username: `admin1`
   - Email: `admin@test.com`
   - Password: `password123`
   - Role: Admin

2. **Add Test Course**
   - Name: "Introduction to Programming"
   - Credits: 4
   - Max Students: 50

3. **Add Test Student**
   - Name: "John Doe"
   - Department: "Computer Science"
   - Year: 2

4. **Create Student Account**
   - Username: `johndoe`
   - Email: `john@test.com`
   - Password: `password123`
   - Role: Student

5. **Enroll Student**
   - Sign in as student
   - Go to Available Courses
   - Click Enroll on the test course
   - Check My Courses to see it listed

---

## System Features

- **Role-Based Access**: Different interfaces for admin and students
- **Course Management**: Add unlimited courses with capacity limits
- **Student Management**: Track students by department and year
- **Enrollment Tracking**: See all enrollments with student and course details
- **Credit Tracking**: Students can see total credits for their enrollments
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Error Handling**: Clear error messages for all operations
- **Real-time Updates**: Immediate feedback on all actions

---

## Support

For issues or questions:
1. Check that all required fields are filled
2. Verify usernames and emails are unique
3. Ensure passwords are at least 6 characters
4. Try logging out and logging back in
5. Clear browser cache if UI seems stale
