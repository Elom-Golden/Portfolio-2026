export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/10">
      <div className="max-w-6xl mx-auto px-5 md:px-8 py-10 text-sm text-ge-muted">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div>
            © {new Date().getFullYear()} <span className="text-ge-text font-semibold">Elom Joël Attisso</span>
          </div>
          <div className="text-ge-muted">
            React • Tailwind • Framer Motion • FR/EN
          </div>
        </div>
      </div>
    </footer>
  );
}
