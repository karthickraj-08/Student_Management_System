import { mockStudents, mockCourses } from './mockData';

// ── In-memory data store (works without backend) ──
let students = [...mockStudents];
let courses = [...mockCourses];
let nextStudentId = 21;
let nextCourseId = 11;

// Helper to simulate async API response
const mock = (data) => new Promise((resolve) => setTimeout(() => resolve({ data }), 300));

// ── Students ──

export const getStudents = ({ page = 1, limit = 10, search = '', department = '', status = '' } = {}) => {
  let filtered = [...students];

  if (search) {
    const q = search.toLowerCase();
    filtered = filtered.filter(
      (s) =>
        s.firstName.toLowerCase().includes(q) ||
        s.lastName.toLowerCase().includes(q) ||
        s.email.toLowerCase().includes(q)
    );
  }
  if (department) filtered = filtered.filter((s) => s.department === department);
  if (status) filtered = filtered.filter((s) => s.status === status);

  const total = filtered.length;
  const pages = Math.max(1, Math.ceil(total / limit));
  const start = (page - 1) * limit;
  const paged = filtered.slice(start, start + limit);

  return mock({
    students: paged,
    pagination: { page, pages, total, limit },
  });
};

export const getStudentStats = () => {
  const totalStudents = students.length;

  const cgpaValues = students.map((s) => s.cgpa).filter(Boolean);
  const averageCgpa = cgpaValues.reduce((a, b) => a + b, 0) / (cgpaValues.length || 1);
  const highestCgpa = Math.max(...cgpaValues, 0);

  const deptMap = {};
  students.forEach((s) => { deptMap[s.department] = (deptMap[s.department] || 0) + 1; });
  const departmentBreakdown = Object.entries(deptMap).map(([department, count]) => ({ department, count }));

  const statusMap = {};
  students.forEach((s) => { statusMap[s.status] = (statusMap[s.status] || 0) + 1; });
  const statusBreakdown = Object.entries(statusMap).map(([status, count]) => ({ status, count }));

  return mock({
    totalStudents,
    cgpa: { averageCgpa, highestCgpa },
    departmentBreakdown,
    statusBreakdown,
  });
};

export const getStudent = (id) => {
  const student = students.find((s) => s._id === id);
  return mock(student);
};

export const createStudent = (data) => {
  const newStudent = {
    ...data,
    _id: `s${nextStudentId++}`,
    courses: (data.courses || []).map((cid) => courses.find((c) => c._id === cid) || cid),
  };
  students.unshift(newStudent);
  return mock(newStudent);
};

export const updateStudent = (id, data) => {
  const idx = students.findIndex((s) => s._id === id);
  if (idx !== -1) {
    students[idx] = {
      ...students[idx],
      ...data,
      courses: (data.courses || []).map((cid) => courses.find((c) => c._id === cid) || cid),
    };
  }
  return mock(students[idx]);
};

export const deleteStudent = (id) => {
  students = students.filter((s) => s._id !== id);
  return mock({ message: 'Student deleted' });
};

// ── Courses ──

export const getCourses = () => mock([...courses]);

export const createCourse = (data) => {
  const newCourse = { ...data, _id: `c${nextCourseId++}` };
  courses.push(newCourse);
  return mock(newCourse);
};

export const updateCourse = (id, data) => {
  const idx = courses.findIndex((c) => c._id === id);
  if (idx !== -1) courses[idx] = { ...courses[idx], ...data };
  return mock(courses[idx]);
};

export const deleteCourse = (id) => {
  courses = courses.filter((c) => c._id !== id);
  return mock({ message: 'Course deleted' });
};
