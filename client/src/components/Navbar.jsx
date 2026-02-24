import { Link, useLocation } from 'react-router-dom';

const navItems = [
  { path: '/', label: 'Dashboard', icon: '◈' },
  { path: '/students', label: 'Students', icon: '◎' },
  { path: '/courses', label: 'Courses', icon: '◆' },
];

export default function Navbar() {
  const { pathname } = useLocation();

  return (
    <nav className="sticky top-0 z-40 backdrop-blur-xl bg-linen/85 border-b border-linen-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-terra to-sand flex items-center justify-center text-white font-display font-bold text-base shadow-sm">
              S
            </div>
            <span className="font-display font-bold text-xl text-ink tracking-tight group-hover:text-terra transition-colors duration-300">
              StudentMS
            </span>
          </Link>

          <div className="flex items-center gap-1">
            {navItems.map(({ path, label, icon }) => {
              const active =
                path === '/' ? pathname === '/' : pathname.startsWith(path);
              return (
                <Link
                  key={path}
                  to={path}
                  className={`relative px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                    active
                      ? 'text-terra bg-terra-pale/60'
                      : 'text-ink-muted hover:text-ink hover:bg-linen-warm'
                  }`}
                >
                  <span className="mr-1.5 text-xs opacity-60">{icon}</span>
                  {label}
                  {active && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-5 h-0.5 bg-terra rounded-full" />
                  )}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}
