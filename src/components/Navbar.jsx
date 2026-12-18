import { useState } from "react";
import { Link } from "react-router-dom";
import profileLogo from "../assets/logo_explerhd_dark.png";

function Navbar({ isDarkMode, setIsDarkMode }) {
	const [isMenuOpen, setIsMenuOpen] = useState(false);
	
	return (
		<>
			<nav className="flex justify-between items-center p-4 bg-white/80 dark:bg-slate-900/80 dark:text-white backdrop-blur-md fixed top-0 left-0 w-full z-50 shadow-sm">
				<Link to="/">
					<img className="w-11 h-11 rounded-full cursor-pointer object-cover" src={profileLogo} alt="ExplerHD" />
				</Link>

				<div className="hidden md:flex gap-6 items-center">
					<a href="#projects" className="hover:text-blue-500 transition">
						Projects
					</a>
					<a href="#services" className="hover:text-blue-500 transition">
						What I make
					</a>
					<a href="#about" className="hover:text-blue-500 transition">
						About
					</a>
					<button onClick={() => setIsDarkMode(!isDarkMode)} className="px-3 py-1 rounded bg-gray-200 dark:bg-gray-700 text-sm hover:bg-gray-300 dark:hover:bg-gray-600 transition">
						{isDarkMode ? "Light" : "Dark"}
					</button>
				</div>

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
					<a href="#services" className="hover:text-blue-500 transition">
						What I make
					</a>
				<a href="#about" className="hover:text-blue-500">
					About
				</a>
				<button
					onClick={() => {
						setIsDarkMode(!isDarkMode);
						setIsMenuOpen(false);
					}}
					className="px-3 py-1 rounded bg-gray-200 dark:bg-gray-700 w-fit"
				>
					{isDarkMode ? "Light mode" : "Dark mode"}
				</button>
			</div>
		</>
	);
}

export default Navbar;
