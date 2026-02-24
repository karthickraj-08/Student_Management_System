import axios from 'axios';

const API = axios.create({ baseURL: '/api' });

// ── Students ──

export const getStudents = (params) => API.get('/students', { params });

export const getStudentStats = () => API.get('/students/stats/summary');

export const getStudent = (id) => API.get(`/students/${id}`);

export const createStudent = (data) => API.post('/students', data);

export const updateStudent = (id, data) => API.put(`/students/${id}`, data);

export const deleteStudent = (id) => API.delete(`/students/${id}`);

// ── Courses ──

export const getCourses = () => API.get('/courses');

export const createCourse = (data) => API.post('/courses', data);

export const updateCourse = (id, data) => API.put(`/courses/${id}`, data);

export const deleteCourse = (id) => API.delete(`/courses/${id}`);
