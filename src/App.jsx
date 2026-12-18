import { useState, useEffect } from "react";
import { BrowserRouter as Router } from "react-router-dom";

import CanvasBackground from "./components/CanvasBackground";
import Navbar from "./components/Navbar";
import ProjectGrid from "./components/ProjectGrid";
import FeaturedProject from "./components/FeaturedProject";
import Footer from "./components/Footer";
import { featured, projects, earlier } from "./data/projects";
import { services } from "./data/services";
import { socials } from "./data/socials";

const bodyText = "text-sm leading-relaxed text-slate-700 dark:text-slate-300";
const strong = "font-semibold text-slate-900 dark:text-white";

function App() {
	const [isDarkMode, setIsDarkMode] = useState(() => window.matchMedia("(prefers-color-scheme: dark)").matches);
	const [isVisible, setIsVisible] = useState(false);

	useEffect(() => {
		document.documentElement.classList.toggle("dark", isDarkMode);
		const timer = setTimeout(() => setIsVisible(true), 100);
		return () => clearTimeout(timer);
	}, [isDarkMode]);

	const fadeUp = `fade-up ${isVisible ? "show" : ""}`;

	return (
		<Router>
			<CanvasBackground />
			<div className="relative z-10 min-h-screen">
				<section className="navbar">
					<Navbar isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />
				</section>

				<div className="text-white min-h-screen flex items-center justify-center">
					<section className={`h-screen flex flex-col justify-center items-center text-center px-4 ${fadeUp}`}>
						<div className="w-max">
							<h2 className="text-5xl sm:text-6xl md:text-9xl font-bold mb-4 border-r-8 border-gray-600 dark:border-gray-300 text-slate-800 dark:text-white clic typewriter-anim">
								ExplerHD
							</h2>
						</div>

						<p className="max-w-xl text-slate-700 dark:text-slate-300 m-5 font-bold md:text-2xl">I make Minecraft Bedrock add-ons, for your desire.</p>

						<p className="max-w-lg text-slate-700 dark:text-gray-300">
							Most of my time goes into Phantasm, my survival add-on that keeps getting bigger. I also take commissions, so if you want
							something built, DM me on Discord.
						</p>
					</section>
				</div>

				<section id="projects" className={`py-16 px-6 ${fadeUp}`}>
					<div className="max-w-6xl mx-auto space-y-6">
						<h2 className="text-3xl font-bold mb-2 text-center text-slate-700 dark:text-gray-300">Projects</h2>
						<FeaturedProject {...featured} />
						<div className="grid sm:grid-cols-2 gap-6">
							{projects.map((project) => (
								<ProjectGrid key={project.name} {...project} />
							))}
						</div>

						<div className="pt-6">
							<h3 className="text-lg font-semibold mb-3 text-slate-700 dark:text-gray-300">Earlier work</h3>
							<ul className="divide-y divide-gray-300/30 dark:divide-gray-700/40">
								{earlier.map((item) => (
									<li key={item.name} className="py-3 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4">
										<a href={item.url} target="_blank" rel="noreferrer" className="font-medium text-slate-800 dark:text-slate-200 hover:text-blue-500 sm:w-48 shrink-0">
											{item.name}
										</a>
										<span className="text-xs text-slate-500 dark:text-slate-400 sm:w-16 shrink-0">{item.type}</span>
										<span className="text-sm text-gray-600 dark:text-gray-400">{item.description}</span>
									</li>
								))}
							</ul>
						</div>
					</div>
				</section>

				<section id="services" className={`py-16 px-6 max-w-6xl mx-auto ${fadeUp}`}>
					<h2 className="text-3xl font-bold mb-2 text-center text-slate-700 dark:text-gray-300">What I make</h2>
					<p className="text-center text-slate-600 dark:text-slate-400 mb-8">Anything Bedrock add-on, mostly the development side. Everything below is something I've already built.</p>
					<div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
						{services.map((service) => (
							<div key={service.title} className="p-4 rounded-xl bg-black/10 dark:bg-white/10">
								<h3 className="font-semibold text-slate-800 dark:text-white mb-1">{service.title}</h3>
								<p className="text-sm text-gray-600 dark:text-gray-300">{service.text}</p>
							</div>
						))}
					</div>
				</section>

				<section id="about" className={`py-20 px-6 max-w-4xl mx-auto ${fadeUp}`}>
					<h2 className="text-3xl font-bold mb-8 text-slate-800 dark:text-slate-200">About me</h2>

					<div className="grid grid-cols-1 md:grid-cols-3 gap-10">
						<div className="md:col-span-2 space-y-4">
							<p className={bodyText}>
								I'm ExplerHD, <span className={strong}>18</span>, from Indonesia. Everything I know about add-ons I picked up from the internet and
								the official docs, mostly by breaking things until they worked.
							</p>
							<p className={bodyText}>
								I do the whole add-on myself: Script API code, behavior and resource pack JSON, models, animations and particles. I also build
								website front ends now and then, like this one.
							</p>
							<p className={bodyText}>
								I work at <span className={strong}>Red Eagle Studios</span>, a Minecraft Official Partner. I speak Indonesian and English, plus a
								little Japanese.
							</p>
						</div>

						<div>
							<h3 className="text-sm font-semibold text-slate-500 dark:text-slate-400 mb-3">Find me on</h3>
							<div className="space-y-2">
								{socials.map((social) => (
									<a
										key={social.label}
										href={social.url}
										target="_blank"
										rel="noreferrer"
										className={`flex items-center justify-between p-3 rounded-lg bg-gray-200/50 dark:bg-gray-700/30 border border-transparent transition group ${social.hover}`}
									>
										<span className={`text-sm font-medium text-slate-800 dark:text-slate-200 transition ${social.text}`}>{social.label}</span>
										<span className={`text-xs text-slate-400 transition ${social.arrow}`}>→</span>
									</a>
								))}
							</div>
							<p className="mt-4 text-xs text-slate-500 dark:text-slate-400">Commissions are open. Discord is the fastest way to reach me.</p>
							<p className="mt-6 font-mono text-[10px] text-slate-400/50 dark:text-slate-500/30 select-none">[cipher_pending...]</p>
						</div>
					</div>
				</section>
				<Footer />
			</div>
		</Router>
	);
}

export default App;
