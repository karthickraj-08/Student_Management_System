// ── Mock Data for standalone frontend deployment ──

let nextStudentId = 21;
let nextCourseId = 11;

const mockCourses = [
  { _id: 'c1', code: 'CS101', name: 'Introduction to Programming', department: 'Computer Science', credits: 3, description: 'Learn the fundamentals of programming using modern languages.' },
  { _id: 'c2', code: 'CS201', name: 'Data Structures & Algorithms', department: 'Computer Science', credits: 4, description: 'Study essential data structures and algorithm design techniques.' },
  { _id: 'c3', code: 'CS301', name: 'Database Systems', department: 'Computer Science', credits: 3, description: 'Relational databases, SQL, and database design principles.' },
  { _id: 'c4', code: 'MATH101', name: 'Calculus I', department: 'Mathematics', credits: 4, description: 'Limits, derivatives, and integrals of single-variable functions.' },
  { _id: 'c5', code: 'MATH201', name: 'Linear Algebra', department: 'Mathematics', credits: 3, description: 'Vectors, matrices, linear transformations, and eigenvalues.' },
  { _id: 'c6', code: 'PHY101', name: 'Mechanics', department: 'Physics', credits: 4, description: 'Newtonian mechanics, energy, momentum, and rotational dynamics.' },
  { _id: 'c7', code: 'ENG101', name: 'Engineering Drawing', department: 'Engineering', credits: 2, description: 'Technical drawing and CAD fundamentals.' },
  { _id: 'c8', code: 'BUS101', name: 'Principles of Management', department: 'Business', credits: 3, description: 'Introduction to management theory and organizational behavior.' },
  { _id: 'c9', code: 'BIO101', name: 'Cell Biology', department: 'Biology', credits: 3, description: 'Structure and function of cells, cell division, and genetics.' },
  { _id: 'c10', code: 'ART101', name: 'Art History', department: 'Arts', credits: 2, description: 'Survey of major art movements from Renaissance to Modern art.' },
];

const mockStudents = [
  { _id: 's1',  firstName: 'Aarav',    lastName: 'Sharma',    email: 'aarav.sharma@email.com',    dateOfBirth: '2002-03-15', department: 'Computer Science', cgpa: 3.85, status: 'Active',    courses: [mockCourses[0], mockCourses[1]] },
  { _id: 's2',  firstName: 'Priya',    lastName: 'Patel',     email: 'priya.patel@email.com',     dateOfBirth: '2001-07-22', department: 'Mathematics',      cgpa: 3.92, status: 'Active',    courses: [mockCourses[3], mockCourses[4]] },
  { _id: 's3',  firstName: 'Rohan',    lastName: 'Gupta',     email: 'rohan.gupta@email.com',     dateOfBirth: '2000-11-08', department: 'Physics',          cgpa: 3.45, status: 'Active',    courses: [mockCourses[5]] },
  { _id: 's4',  firstName: 'Sneha',    lastName: 'Reddy',     email: 'sneha.reddy@email.com',     dateOfBirth: '2003-01-30', department: 'Computer Science', cgpa: 3.78, status: 'Active',    courses: [mockCourses[0], mockCourses[2]] },
  { _id: 's5',  firstName: 'Arjun',    lastName: 'Singh',     email: 'arjun.singh@email.com',     dateOfBirth: '2001-05-14', department: 'Engineering',      cgpa: 3.20, status: 'Active',    courses: [mockCourses[6]] },
  { _id: 's6',  firstName: 'Ananya',   lastName: 'Kumar',     email: 'ananya.kumar@email.com',    dateOfBirth: '2002-09-03', department: 'Business',         cgpa: 3.67, status: 'Active',    courses: [mockCourses[7]] },
  { _id: 's7',  firstName: 'Vikram',   lastName: 'Joshi',     email: 'vikram.joshi@email.com',    dateOfBirth: '1999-12-25', department: 'Computer Science', cgpa: 3.95, status: 'Graduated', courses: [mockCourses[0], mockCourses[1], mockCourses[2]] },
  { _id: 's8',  firstName: 'Meera',    lastName: 'Nair',      email: 'meera.nair@email.com',      dateOfBirth: '2002-06-17', department: 'Biology',          cgpa: 3.54, status: 'Active',    courses: [mockCourses[8]] },
  { _id: 's9',  firstName: 'Karthik',  lastName: 'Menon',     email: 'karthik.menon@email.com',   dateOfBirth: '2001-02-28', department: 'Mathematics',      cgpa: 2.89, status: 'Inactive',  courses: [mockCourses[3]] },
  { _id: 's10', firstName: 'Diya',     lastName: 'Iyer',      email: 'diya.iyer@email.com',       dateOfBirth: '2003-04-10', department: 'Arts',             cgpa: 3.33, status: 'Active',    courses: [mockCourses[9]] },
  { _id: 's11', firstName: 'Rahul',    lastName: 'Verma',     email: 'rahul.verma@email.com',     dateOfBirth: '2000-08-20', department: 'Engineering',      cgpa: 3.12, status: 'Graduated', courses: [mockCourses[6]] },
  { _id: 's12', firstName: 'Kavya',    lastName: 'Desai',     email: 'kavya.desai@email.com',     dateOfBirth: '2002-10-05', department: 'Computer Science', cgpa: 3.60, status: 'Active',    courses: [mockCourses[1], mockCourses[2]] },
  { _id: 's13', firstName: 'Aditya',   lastName: 'Rao',       email: 'aditya.rao@email.com',      dateOfBirth: '2001-01-12', department: 'Physics',          cgpa: 2.75, status: 'Suspended', courses: [mockCourses[5]] },
  { _id: 's14', firstName: 'Ishita',   lastName: 'Chopra',    email: 'ishita.chopra@email.com',   dateOfBirth: '2003-07-09', department: 'Business',         cgpa: 3.88, status: 'Active',    courses: [mockCourses[7]] },
  { _id: 's15', firstName: 'Siddharth',lastName: 'Malhotra',  email: 'sid.malhotra@email.com',    dateOfBirth: '2000-03-27', department: 'Mathematics',      cgpa: 3.40, status: 'Graduated', courses: [mockCourses[3], mockCourses[4]] },
  { _id: 's16', firstName: 'Nisha',    lastName: 'Agarwal',   email: 'nisha.agarwal@email.com',   dateOfBirth: '2002-12-01', department: 'Biology',          cgpa: 3.72, status: 'Active',    courses: [mockCourses[8]] },
  { _id: 's17', firstName: 'Deepak',   lastName: 'Bhatt',     email: 'deepak.bhatt@email.com',    dateOfBirth: '2001-09-19', department: 'Computer Science', cgpa: 3.50, status: 'Active',    courses: [mockCourses[0]] },
  { _id: 's18', firstName: 'Pooja',    lastName: 'Saxena',    email: 'pooja.saxena@email.com',    dateOfBirth: '2003-05-06', department: 'Arts',             cgpa: 3.15, status: 'Inactive',  courses: [mockCourses[9]] },
  { _id: 's19', firstName: 'Manish',   lastName: 'Tiwari',    email: 'manish.tiwari@email.com',   dateOfBirth: '2000-06-23', department: 'Engineering',      cgpa: 3.05, status: 'Active',    courses: [mockCourses[6]] },
  { _id: 's20', firstName: 'Ritu',     lastName: 'Bansal',    email: 'ritu.bansal@email.com',     dateOfBirth: '2002-08-14', department: 'Chemistry',        cgpa: 3.62, status: 'Active',    courses: [] },
];

export { mockStudents, mockCourses, nextStudentId, nextCourseId };
