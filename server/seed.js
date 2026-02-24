const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Student = require('./models/Student');
const Course = require('./models/Course');

dotenv.config();

const courses = [
  { code: 'CS101', name: 'Introduction to Computer Science', department: 'Computer Science', credits: 3, description: 'Fundamentals of computing and programming' },
  { code: 'CS201', name: 'Data Structures & Algorithms', department: 'Computer Science', credits: 4, description: 'Study of data organization and algorithm design' },
  { code: 'CS301', name: 'Database Systems', department: 'Computer Science', credits: 3, description: 'Relational databases, SQL, and NoSQL systems' },
  { code: 'MATH101', name: 'Calculus I', department: 'Mathematics', credits: 4, description: 'Limits, derivatives, and integrals' },
  { code: 'MATH201', name: 'Linear Algebra', department: 'Mathematics', credits: 3, description: 'Vectors, matrices, and linear transformations' },
  { code: 'PHY101', name: 'Physics I', department: 'Physics', credits: 4, description: 'Mechanics, thermodynamics, and waves' },
  { code: 'PHY201', name: 'Electromagnetism', department: 'Physics', credits: 3, description: 'Electric fields, magnetism, and circuits' },
  { code: 'CHEM101', name: 'General Chemistry', department: 'Chemistry', credits: 4, description: 'Atomic structure, bonding, and reactions' },
  { code: 'BIO101', name: 'Introduction to Biology', department: 'Biology', credits: 3, description: 'Cell biology, genetics, and evolution' },
  { code: 'ENG101', name: 'Engineering Principles', department: 'Engineering', credits: 3, description: 'Fundamentals of engineering design' },
  { code: 'BUS101', name: 'Introduction to Business', department: 'Business', credits: 3, description: 'Overview of business concepts and practices' },
  { code: 'ART101', name: 'Art History', department: 'Arts', credits: 3, description: 'Survey of Western art from antiquity to modern' },
];

const students = [
  { firstName: 'Alice', lastName: 'Johnson', email: 'alice.johnson@university.edu', dateOfBirth: '2002-03-15', department: 'Computer Science', cgpa: 9.2, status: 'Active' },
  { firstName: 'Bob', lastName: 'Smith', email: 'bob.smith@university.edu', dateOfBirth: '2001-07-22', department: 'Computer Science', cgpa: 8.5, status: 'Active' },
  { firstName: 'Carol', lastName: 'Williams', email: 'carol.williams@university.edu', dateOfBirth: '2003-01-10', department: 'Mathematics', cgpa: 9.6, status: 'Active' },
  { firstName: 'David', lastName: 'Brown', email: 'david.brown@university.edu', dateOfBirth: '2000-11-05', department: 'Physics', cgpa: 7.8, status: 'Graduated' },
  { firstName: 'Eva', lastName: 'Davis', email: 'eva.davis@university.edu', dateOfBirth: '2002-06-18', department: 'Chemistry', cgpa: 8.9, status: 'Active' },
  { firstName: 'Frank', lastName: 'Miller', email: 'frank.miller@university.edu', dateOfBirth: '2001-09-30', department: 'Biology', cgpa: 6.8, status: 'Active' },
  { firstName: 'Grace', lastName: 'Wilson', email: 'grace.wilson@university.edu', dateOfBirth: '2003-04-25', department: 'Engineering', cgpa: 9.0, status: 'Active' },
  { firstName: 'Henry', lastName: 'Moore', email: 'henry.moore@university.edu', dateOfBirth: '2000-12-08', department: 'Business', cgpa: 7.5, status: 'Graduated' },
  { firstName: 'Ivy', lastName: 'Taylor', email: 'ivy.taylor@university.edu', dateOfBirth: '2002-08-14', department: 'Arts', cgpa: 8.2, status: 'Active' },
  { firstName: 'Jack', lastName: 'Anderson', email: 'jack.anderson@university.edu', dateOfBirth: '2001-02-20', department: 'Computer Science', cgpa: 6.2, status: 'Inactive' },
  { firstName: 'Karen', lastName: 'Thomas', email: 'karen.thomas@university.edu', dateOfBirth: '2003-05-12', department: 'Mathematics', cgpa: 9.8, status: 'Active' },
  { firstName: 'Leo', lastName: 'Jackson', email: 'leo.jackson@university.edu', dateOfBirth: '2002-10-03', department: 'Physics', cgpa: 8.0, status: 'Active' },
  { firstName: 'Mia', lastName: 'White', email: 'mia.white@university.edu', dateOfBirth: '2001-01-28', department: 'Engineering', cgpa: 8.9, status: 'Active' },
  { firstName: 'Nathan', lastName: 'Harris', email: 'nathan.harris@university.edu', dateOfBirth: '2000-07-15', department: 'Business', cgpa: 5.8, status: 'Suspended' },
  { firstName: 'Olivia', lastName: 'Martin', email: 'olivia.martin@university.edu', dateOfBirth: '2003-09-22', department: 'Computer Science', cgpa: 9.4, status: 'Active' },
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB connected for seeding');

    // Clear existing data
    await Student.deleteMany({});
    await Course.deleteMany({});
    console.log('Cleared existing data');

    // Insert courses
    const createdCourses = await Course.insertMany(courses);
    console.log(`Inserted ${createdCourses.length} courses`);

    // Assign random courses to students
    const studentsWithCourses = students.map((student) => {
      const deptCourses = createdCourses.filter(
        (c) => c.department === student.department
      );
      const otherCourses = createdCourses.filter(
        (c) => c.department !== student.department
      );
      const assigned = [...deptCourses];
      // Add 1-2 random courses from other departments
      const shuffled = otherCourses.sort(() => 0.5 - Math.random());
      assigned.push(...shuffled.slice(0, Math.floor(Math.random() * 2) + 1));
      return {
        ...student,
        courses: assigned.map((c) => c._id),
      };
    });

    const createdStudents = await Student.insertMany(studentsWithCourses);
    console.log(`Inserted ${createdStudents.length} students`);

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
};

seedDB();
