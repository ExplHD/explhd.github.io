export default function Footer() {
  return (
    <footer className="w-full mt-24 border-t border-gray-300/20 dark:border-gray-700/30 bg-white/5 dark:bg-slate-950/20 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-slate-500 dark:text-slate-400">
        
        {/* Kiri: Brand & Status */}
        <div className="flex flex-col items-center sm:items-start gap-1">
          <span className="font-bold text-slate-800 dark:text-white text-base">ExplerHD</span>
          <p>© {new Date().getFullYear()} — Made with React & Tailwind</p>
        </div>

        {/* Kanan: Navigasi Cepat / Status Kerja */}
        <div className="flex gap-6 items-center">
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 text-green-500 text-xs font-medium border border-green-500/20">
            ● Available for Commissions
          </div>
          <a href="#projects" className="hover:text-blue-500 transition">Projects</a>
          <a href="#about" className="hover:text-blue-500 transition">About</a>
        </div>

      </div>
    </footer>
  );
}