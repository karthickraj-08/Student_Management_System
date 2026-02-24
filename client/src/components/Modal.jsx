export default function Modal({ open, onClose, title, children }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-ink/20 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />

      <div className="relative bg-linen-card border border-linen-border rounded-2xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto animate-slide-up"
           style={{ boxShadow: '0 20px 60px rgba(44, 36, 22, 0.12), 0 4px 16px rgba(44, 36, 22, 0.06)' }}>
        <div className="flex items-center justify-between px-6 py-4 border-b border-linen-border">
          <h2 className="font-display font-bold text-xl text-ink">{title}</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-xl flex items-center justify-center text-ink-muted hover:text-ink hover:bg-linen-warm transition-all duration-200"
          >
            ✕
          </button>
        </div>

        <div className="px-6 py-5">{children}</div>
      </div>
    </div>
  );
}
