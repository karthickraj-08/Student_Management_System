import { useEffect, useState } from 'react';
import { getCourses, createCourse, updateCourse, deleteCourse } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import Modal from '../components/Modal';
import CourseForm from '../components/CourseForm';

const emptyForm = { code: '', name: '', department: '', credits: '', description: '' };

const deptTint = {
  'Computer Science': 'from-terra/10 to-terra/3',
  Mathematics: 'from-sand/15 to-sand/5',
  Physics: 'from-olive/10 to-olive/3',
  Chemistry: 'from-danger/8 to-danger/3',
  Biology: 'from-olive/15 to-olive/5',
  Engineering: 'from-terra/8 to-sand/5',
  Business: 'from-sand/10 to-terra/3',
  Arts: 'from-clay/10 to-sand/5',
};

export default function Courses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [formData, setFormData] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const fetchCourses = async () => {
    setLoading(true);
    setError('');
    try { const { data } = await getCourses(); setCourses(data); }
    catch (err) { setError(err.response?.data?.message || 'Failed to load courses'); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchCourses(); }, []);

  const openCreate = () => { setEditing(null); setFormData(emptyForm); setModalOpen(true); };
  const openEdit = (course) => { setEditing(course); setFormData({ ...course }); setModalOpen(true); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editing) await updateCourse(editing._id, formData);
      else await createCourse(formData);
      setModalOpen(false);
      fetchCourses();
    } catch (err) { alert(err.response?.data?.message || 'Save failed'); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete course "${name}"?`)) return;
    try { await deleteCourse(id); fetchCourses(); }
    catch (err) { alert(err.response?.data?.message || 'Delete failed'); }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between opacity-0 animate-fade-up">
        <div>
          <h1 className="font-display font-extrabold text-3xl text-ink tracking-tight">Courses</h1>
          <p className="text-ink-muted text-sm mt-1">Manage course catalog</p>
        </div>
        <button onClick={openCreate} className="btn-primary">+ Add Course</button>
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : error ? (
        <p className="text-center text-danger py-8">{error}</p>
      ) : courses.length === 0 ? (
        <div className="card p-12 text-center">
          <p className="text-ink-muted">No courses found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {courses.map((c, i) => (
            <div
              key={c._id}
              className={`card p-5 flex flex-col justify-between opacity-0 animate-fade-up stagger-${Math.min(i + 1, 6)} bg-gradient-to-br ${deptTint[c.department] || ''}`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono font-bold bg-terra/10 text-terra px-2.5 py-1 rounded-lg">
                    {c.code}
                  </span>
                  <span className="text-xs font-mono text-ink-muted">{c.credits} cr</span>
                </div>
                <h3 className="font-display font-bold text-ink text-base">{c.name}</h3>
                <p className="text-xs text-ink-soft mt-1">{c.department}</p>
                {c.description && (
                  <p className="text-xs text-ink-muted mt-3 leading-relaxed line-clamp-2">{c.description}</p>
                )}
              </div>
              <div className="flex gap-2 mt-4 pt-3 border-t border-linen-border/50">
                <button onClick={() => openEdit(c)} className="btn-ghost text-xs">Edit</button>
                <button onClick={() => handleDelete(c._id, c.name)} className="btn-ghost text-xs text-danger hover:text-danger hover:bg-danger/10">Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Course' : 'New Course'}>
        <CourseForm formData={formData} onChange={setFormData} onSubmit={handleSubmit} submitLabel={editing ? 'Update' : 'Create'} loading={saving} />
      </Modal>
    </div>
  );
}
