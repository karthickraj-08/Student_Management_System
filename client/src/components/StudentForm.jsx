const DEPARTMENTS = [
  'Computer Science',
  'Mathematics',
  'Physics',
  'Chemistry',
  'Biology',
  'Engineering',
  'Business',
  'Arts',
];

const STATUSES = ['Active', 'Inactive', 'Graduated', 'Suspended'];

export default function StudentForm({
  formData,
  onChange,
  onSubmit,
  courses = [],
  submitLabel = 'Save',
  loading = false,
}) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    onChange({ ...formData, [name]: value });
  };

  const handleCoursesChange = (e) => {
    const selected = Array.from(e.target.selectedOptions, (o) => o.value);
    onChange({ ...formData, courses: selected });
  };

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="label">First Name *</label>
          <input
            name="firstName"
            value={formData.firstName || ''}
            onChange={handleChange}
            required
            className="input-field"
          />
        </div>
        <div>
          <label className="label">Last Name *</label>
          <input
            name="lastName"
            value={formData.lastName || ''}
            onChange={handleChange}
            required
            className="input-field"
          />
        </div>
      </div>

      <div>
        <label className="label">Email *</label>
        <input
          name="email"
          type="email"
          value={formData.email || ''}
          onChange={handleChange}
          required
          className="input-field"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="label">Date of Birth *</label>
          <input
            name="dateOfBirth"
            type="date"
            value={formData.dateOfBirth ? formData.dateOfBirth.substring(0, 10) : ''}
            onChange={handleChange}
            required
            className="input-field"
          />
        </div>
        <div>
          <label className="label">CGPA</label>
          <input
            name="cgpa"
            type="number"
            step="0.01"
            min="1"
            max="10"
            value={formData.cgpa ?? ''}
            onChange={handleChange}
            className="input-field font-mono"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="label">Department *</label>
          <select
            name="department"
            value={formData.department || ''}
            onChange={handleChange}
            required
            className="select-field"
          >
            <option value="">Select…</option>
            {DEPARTMENTS.map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="label">Status</label>
          <select
            name="status"
            value={formData.status || 'Active'}
            onChange={handleChange}
            className="select-field"
          >
            {STATUSES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
      </div>

      {courses.length > 0 && (
        <div>
          <label className="label">Courses (Ctrl/Cmd + click)</label>
          <select
            multiple
            value={formData.courses || []}
            onChange={handleCoursesChange}
            className="input-field h-32 font-mono text-xs"
          >
            {courses.map((c) => (
              <option key={c._id} value={c._id}>
                {c.code} — {c.name}
              </option>
            ))}
          </select>
        </div>
      )}

      <div className="flex justify-end pt-3 border-t border-linen-border">
        <button type="submit" disabled={loading} className="btn-primary">
          {loading ? 'Saving…' : submitLabel}
        </button>
      </div>
    </form>
  );
}
