export default function Footer() {
	return (
		<footer className="w-full mt-24 border-t border-gray-300/20 dark:border-gray-700/30">
			<div className="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-slate-500 dark:text-slate-400">
				<p>© {new Date().getFullYear()} ExplerHD</p>
				<div className="flex gap-6">
					<a href="#projects" className="hover:text-blue-500 transition">Projects</a>
					<a href="#about" className="hover:text-blue-500 transition">About</a>
				</div>
			</div>
		</footer>
	);
}
