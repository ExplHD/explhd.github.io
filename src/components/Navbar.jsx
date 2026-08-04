import { useState } from "react";
import { Link } from "react-router-dom";
import profileLogo from "../assets/logo_explerhd_dark.png";

function Navbar({ isDarkMode, setIsDarkMode }) {
	const [isMenuOpen, setIsMenuOpen] = useState(false);
	
	return (
		<>
			{/* Saya tambahkan text-slate-900 dan dark:text-white di sini */}
			<nav className="flex justify-between items-center p-4 bg-white/80 dark:bg-slate-900/80 text-black-900 dark:text-white backdrop-blur-md fixed top-0 left-0 w-full z-50 shadow-sm">
				<Link to="/">
					{/* Menggunakan fallback teks jika gambar gagal dimuat */}
					{profileLogo ? (
						<img className="w-11 h-11 rounded-full cursor-pointer object-cover" src={profileLogo} alt="Logo" />
					) : (
						<span className="font-bold">HOME</span>
					)}
				</Link>

				<div className="hidden md:flex gap-6 items-center">
					<a href="#projects" className="hover:text-blue-500 transition">
						Projects
					</a>
					<a href="#about" className="hover:text-blue-500 transition">
						About Me
					</a>
					{/* TOMBOL TOGGLE THEME DESKTOP */}
					<button onClick={() => setIsDarkMode(!isDarkMode)} className="px-3 py-1 rounded bg-gray-200 dark:bg-gray-700 hover:scale-105 transition">
						{isDarkMode ? "☀️" : "🌙"}
					</button>
				</div>

				{/* TOMBOL MENU MOBILE */}
				<button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden px-3 py-1 rounded bg-gray-200 dark:bg-gray-700">
					{isMenuOpen ? "✕" : "☰"}
				</button>
			</nav>

			<div
				className={`${
					isMenuOpen ? "flex" : "hidden"
				} fixed top-16 left-0 w-full bg-white dark:bg-slate-900 p-4 flex flex-col gap-4 z-50 text-slate-900 dark:text-white`}
			>
				<a href="#projects" className="hover:text-blue-500">
					Projects
				</a>
				<a href="#about" className="hover:text-blue-500">
					About Me
				</a>
				<a href="#social" className="hover:text-blue-500">
					Social
				</a>
				<button
					onClick={() => {
						setIsDarkMode(!isDarkMode);
						setIsMenuOpen(false); // Tutup menu setelah klik
					}}
					className="px-3 py-1 rounded bg-gray-200 dark:bg-gray-700 w-fit"
				>
					{isDarkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
				</button>
			</div>
		</>
	);
}

export default Navbar;
