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

export default function CourseForm({
  formData,
  onChange,
  onSubmit,
  submitLabel = 'Save',
  loading = false,
}) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    onChange({ ...formData, [name]: value });
  };

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="label">Course Code *</label>
          <input
            name="code"
            value={formData.code || ''}
            onChange={handleChange}
            required
            placeholder="e.g. CS101"
            className="input-field font-mono"
          />
        </div>
        <div>
          <label className="label">Credits *</label>
          <input
            name="credits"
            type="number"
            min="1"
            max="6"
            value={formData.credits ?? ''}
            onChange={handleChange}
            required
            className="input-field font-mono"
          />
        </div>
      </div>

      <div>
        <label className="label">Course Name *</label>
        <input
          name="name"
          value={formData.name || ''}
          onChange={handleChange}
          required
          className="input-field"
        />
      </div>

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
        <label className="label">Description</label>
        <textarea
          name="description"
          value={formData.description || ''}
          onChange={handleChange}
          rows={3}
          className="input-field resize-none"
        />
      </div>

      <div className="flex justify-end pt-3 border-t border-linen-border">
        <button type="submit" disabled={loading} className="btn-primary">
          {loading ? 'Saving…' : submitLabel}
        </button>
      </div>
    </form>
  );
}
