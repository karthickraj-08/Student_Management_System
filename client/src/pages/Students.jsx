import { useEffect, useState, useCallback } from 'react';
import {
  getStudents,
  createStudent,
  updateStudent,
  deleteStudent,
  getCourses,
} from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import Pagination from '../components/Pagination';
import Modal from '../components/Modal';
import StudentForm from '../components/StudentForm';

const DEPARTMENTS = [
  'Computer Science', 'Mathematics', 'Physics', 'Chemistry',
  'Biology', 'Engineering', 'Business', 'Arts',
];
const STATUSES = ['Active', 'Inactive', 'Graduated', 'Suspended'];

const statusBadge = {
  Active: 'bg-olive/10 text-olive',
  Inactive: 'bg-ink-muted/8 text-ink-muted',
  Graduated: 'bg-sand/15 text-clay',
  Suspended: 'bg-danger/10 text-danger',
};

const emptyForm = {
  firstName: '', lastName: '', email: '', dateOfBirth: '',
  department: '', cgpa: '', status: 'Active', courses: [],
};

export default function Students() {
  const [students, setStudents] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0, limit: 10 });
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [search, setSearch] = useState('');
  const [department, setDepartment] = useState('');
  const [status, setStatus] = useState('');
  const [page, setPage] = useState(1);

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [formData, setFormData] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const fetchStudents = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const { data } = await getStudents({ page, search, department, status, limit: 10 });
      setStudents(data.students);
      setPagination(data.pagination);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load students');
    } finally {
      setLoading(false);
    }
  }, [page, search, department, status]);

  useEffect(() => { fetchStudents(); }, [fetchStudents]);
  useEffect(() => { getCourses().then(({ data }) => setCourses(data)).catch(() => {}); }, []);
  useEffect(() => { setPage(1); }, [search, department, status]);

  const openCreate = () => { setEditing(null); setFormData(emptyForm); setModalOpen(true); };
  const openEdit = (student) => {
    setEditing(student);
    setFormData({ ...student, courses: student.courses?.map((c) => c._id || c) || [] });
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editing) await updateStudent(editing._id, formData);
      else await createStudent(formData);
      setModalOpen(false);
      fetchStudents();
    } catch (err) {
      alert(err.response?.data?.message || 'Save failed');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete student "${name}"?`)) return;
    try { await deleteStudent(id); fetchStudents(); }
    catch (err) { alert(err.response?.data?.message || 'Delete failed'); }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between opacity-0 animate-fade-up">
        <div>
          <h1 className="font-display font-extrabold text-3xl text-ink tracking-tight">Students</h1>
          <p className="text-ink-muted text-sm mt-1">Manage student records</p>
        </div>
        <button onClick={openCreate} className="btn-primary">+ Add Student</button>
      </div>

      {/* Filters */}
      <div className="card p-4 flex flex-wrap gap-3 opacity-0 animate-fade-up stagger-1">
        <input
          type="text"
          placeholder="Search by name or email…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="input-field flex-1 min-w-[200px]"
        />
        <select value={department} onChange={(e) => setDepartment(e.target.value)} className="select-field w-auto">
          <option value="">All Departments</option>
          {DEPARTMENTS.map((d) => <option key={d} value={d}>{d}</option>)}
        </select>
        <select value={status} onChange={(e) => setStatus(e.target.value)} className="select-field w-auto">
          <option value="">All Statuses</option>
          {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      {/* Table */}
      {loading ? (
        <LoadingSpinner />
      ) : error ? (
        <p className="text-center text-danger py-8">{error}</p>
      ) : students.length === 0 ? (
        <div className="card p-12 text-center">
          <p className="text-ink-muted">No students found.</p>
        </div>
      ) : (
        <div className="card overflow-hidden opacity-0 animate-fade-up stagger-2">
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr className="border-b border-linen-border">
                  {['Name', 'Email', 'Department', 'CGPA', 'Status', ''].map((h) => (
                    <th key={h} className="px-5 py-3.5 text-left text-[11px] font-bold text-ink-muted uppercase tracking-widest">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {students.map((s) => (
                  <tr key={s._id} className="border-b border-linen-border/50 hover:bg-linen-warm transition-colors duration-150">
                    <td className="px-5 py-3.5 text-sm font-semibold text-ink">
                      {s.firstName} {s.lastName}
                    </td>
                    <td className="px-5 py-3.5 font-mono text-xs text-ink-soft">{s.email}</td>
                    <td className="px-5 py-3.5 text-sm text-ink-soft">{s.department}</td>
                    <td className="px-5 py-3.5 font-mono text-sm font-medium text-terra">{s.cgpa?.toFixed(2)}</td>
                    <td className="px-5 py-3.5">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-lg text-xs font-semibold ${statusBadge[s.status] || ''}`}>
                        {s.status}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-right space-x-1">
                      <button onClick={() => openEdit(s)} className="btn-ghost text-xs">Edit</button>
                      <button
                        onClick={() => handleDelete(s._id, `${s.firstName} ${s.lastName}`)}
                        className="btn-ghost text-xs text-danger hover:text-danger hover:bg-danger/10"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="px-5 pb-4">
            <Pagination pagination={pagination} onPageChange={setPage} />
          </div>
        </div>
      )}

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Student' : 'New Student'}>
        <StudentForm
          formData={formData}
          onChange={setFormData}
          onSubmit={handleSubmit}
          courses={courses}
          submitLabel={editing ? 'Update' : 'Create'}
          loading={saving}
        />
      </Modal>
    </div>
  );
}
