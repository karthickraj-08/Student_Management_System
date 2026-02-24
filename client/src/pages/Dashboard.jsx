import { useEffect, useState } from 'react';
import { getStudentStats } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';

const statusConfig = {
  Active: { bg: 'bg-olive/10', text: 'text-olive', dot: 'bg-olive' },
  Inactive: { bg: 'bg-ink-muted/8', text: 'text-ink-muted', dot: 'bg-ink-muted' },
  Graduated: { bg: 'bg-sand/15', text: 'text-clay', dot: 'bg-sand' },
  Suspended: { bg: 'bg-danger/10', text: 'text-danger', dot: 'bg-danger' },
};

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await getStudentStats();
        setStats(data);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load statistics');
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return <LoadingSpinner />;
  if (error) return <p className="text-center text-danger py-8">{error}</p>;
  if (!stats) return null;

  return (
    <div className="space-y-8">
      <div className="opacity-0 animate-fade-up">
        <h1 className="font-display font-extrabold text-3xl text-ink tracking-tight">
          Dashboard
        </h1>
        <p className="text-ink-muted text-sm mt-1">Overview of your student records</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Students" value={stats.totalStudents} accent="terra" delay="stagger-1" />
        <StatCard label="Average CGPA" value={stats.cgpa.averageCgpa?.toFixed(2) ?? '—'} accent="sand" delay="stagger-2" />
        <StatCard label="Highest CGPA" value={stats.cgpa.highestCgpa?.toFixed(2) ?? '—'} accent="olive" delay="stagger-3" />
        <StatCard label="Departments" value={stats.departmentBreakdown.length} accent="terra" delay="stagger-4" />
      </div>

      {/* Department Breakdown */}
      <div className="card p-6 opacity-0 animate-fade-up stagger-4" style={{ animationDelay: '0.2s' }}>
        <h2 className="font-display font-bold text-lg text-ink mb-5">
          Students by Department
        </h2>
        <div className="space-y-4">
          {stats.departmentBreakdown.map(({ department, count }, i) => {
            const pct = (count / stats.totalStudents) * 100;
            return (
              <div key={department} className="group">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm text-ink-soft font-medium">{department}</span>
                  <span className="text-xs font-mono text-ink-muted">{count} students</span>
                </div>
                <div className="h-2 bg-linen-warm rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-terra to-sand transition-all duration-700 ease-out"
                    style={{ width: `${pct}%`, transitionDelay: `${i * 80}ms` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Status */}
      <div className="card p-6 opacity-0 animate-fade-up stagger-5" style={{ animationDelay: '0.25s' }}>
        <h2 className="font-display font-bold text-lg text-ink mb-5">
          Students by Status
        </h2>
        <div className="flex flex-wrap gap-3">
          {stats.statusBreakdown.map(({ status, count }) => {
            const cfg = statusConfig[status] || statusConfig.Inactive;
            return (
              <div key={status} className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl border border-linen-border ${cfg.bg}`}>
                <span className={`w-2 h-2 rounded-full ${cfg.dot}`} />
                <span className={`text-sm font-semibold ${cfg.text}`}>{status}</span>
                <span className="text-xs font-mono text-ink-muted">{count}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

const accentStyles = {
  terra: { border: 'border-l-terra', text: 'text-terra' },
  sand: { border: 'border-l-sand', text: 'text-clay' },
  olive: { border: 'border-l-olive', text: 'text-olive' },
};

function StatCard({ label, value, accent = 'terra', delay = '' }) {
  const { border, text } = accentStyles[accent];
  return (
    <div className={`card p-5 border-l-[3px] ${border} opacity-0 animate-fade-up ${delay}`}>
      <p className="text-xs uppercase tracking-wider text-ink-muted font-semibold">{label}</p>
      <p className={`text-3xl font-display font-extrabold mt-2 ${text}`}>{value}</p>
    </div>
  );
}
