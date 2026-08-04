import { useState, useEffect, useMemo } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import CanvasBackground from "./components/CanvasBackground";
import Navbar from "./components/Navbar";
import ProjectGrid from "./components/ProjectGrid";
import Footer from "./components/Footer";
import SkillBar from "./components/Skillbar";

import imagePhantasm from "./assets/phantasm.png";
import imageTpsCounter from "./assets/tps-counter.png";
import imageFates from "./assets/the-fates-intertwined.png";

function App() {
	const [isDarkMode, setIsDarkMode] = useState(() => {
		const preferedDarkSystem = window.matchMedia("(prefers-color-scheme: dark)").matches;

		return preferedDarkSystem;
	});

	// State untuk mengontrol apakah animasi fade-up sudah boleh muncul atau belum
	const [isVisible, setIsVisible] = useState(false);

	useEffect(() => {
		if (isDarkMode) {
			document.documentElement.classList.add("dark");
		} else {
			document.documentElement.classList.remove("dark");
		}

		const timer = setTimeout(() => {
			setIsVisible(true);
		}, 100);

		return () => clearTimeout(timer);
	}, [isDarkMode]);
	return (
		<Router>
			<CanvasBackground />
			<div className="relative z-10 min-h-screen">
				<section className="navbar">
					<Navbar isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />
				</section>

				<div className="text-white min-h-screen flex items-center justify-center">
					{/* Pemicu Dinamis: Jika isVisible=true, tambahkan class 'show' */}
					<section className={`h-screen flex flex-col justify-center items-center text-center px-4 fade-up ${isVisible ? "show" : ""}`}>
						<div className="w-max">
							<h2 className="text-5xl sm:text-6xl md:text-9xl font-bold mb-4 border-r-8 border-gray-600 dark:border-gray-300 text-slate-800 dark:text-white clic typewriter-anim">
								ExplerHD
							</h2>
						</div>

						<p className="max-w-xl text-slate-700 dark:text-slate-300 m-5 font-bold text-s md:text-2xl">A Developer ready to build your desire!</p>

						{/* Kotak Deskripsi dengan kombinasi Tailwind & Glassmorphism */}
						<div className="w-4/5 md:w-auto p-6 justify-center place-items-center flex flex-col bg-white/10 dark:bg-gray-800/40 border border-gray-300/30 dark:border-gray-700/50 rounded-lg backdrop-blur-md shadow-xl">
							<p className="max-w-xl text-slate-700 dark:text-gray-300">
								A Developer that mainly develop Minecraft Mods. Currently I Maintaining Phantasm to make them a mega mod project, any offers or
								feedback you can send it at My Discord DM!
							</p>
							<p className="max-w-xl text-slate-700 dark:text-gray-300 mt-4 font-semibold ">
								Currently OPEN TO COMMISSION! You can DM me on Discord!
							</p>
						</div>
					</section>
				</div>

				<section id="projects" class={`py-16 px-6 fade-up ${isVisible ? "show" : ""}`}>
					<h2 class="text-3xl font-bold mb-8 text-center text-slate-700 dark:text-gray-300">Projects</h2>
					<div id="projectList" class="grid md:grid-cols-3 gap-6">
						<a href="https://www.curseforge.com/minecraft-bedrock/addons/phantasm" target="_blank">
							<ProjectGrid
							projectName="Phantasm"
							projectImage={imagePhantasm}
							projectType="Add-On"
							projectDescription="Phantasm expands survival with layered progression: new weapons, tools, enemies, bosses, upgradeable skills, structures, and a built-in in-game guidebook for balanced vanilla-friendly gameplay."
							/>
						</a>

						<a href="https://www.curseforge.com/minecraft-bedrock/addons/lightweight-tps-counter" target="_blank">
							<ProjectGrid
							projectName="Lightweight TPS Counter"
							projectImage={imageTpsCounter}
							projectType="Add-On"
							projectDescription="A Lightweight Add-On that add TPS Counter to your world, showing your current tick per second. Useful for many cases, like server, add-on developing, intensive survival, and add-ons stacking."
							/>
						</a>

						<a href="https://www.curseforge.com/minecraft-bedrock/addons/the-fates-intertwined" target="_blank">
							<ProjectGrid
							projectName="The Fates Intertwined"
							projectImage={imageFates}
							projectType="Add-On"
							projectDescription="An Add-Ons that adds more game content such as new weapons, modified boss fight, and a new bosses waiting for you"
							/>
						</a>

						<a href="https://mcpedl.com/nova-parkour-adventure-map-1/" target="_blank">
							<ProjectGrid
							projectName="Nova Parkour v1.1"
							projectImage={"https://st2.mcpedl.com/submissions/65871/100/screenshot20210714093853661commojangminecraftpe_1-520x245.png"}
							projectType="World"
							projectDescription="A Parkour map when I started to learning more about Add-Ons."
							/>
						</a>

						<a href="https://www.mediafire.com/file/gsqj5gs7ximpl1m/Hex_V1.0.0.mcaddon/file" target="_blank">
							<ProjectGrid
							projectName="Legends of Hex"
							projectImage={"https://st2.mcpedl.com/submissions/61680/101/20210609164319_1-520x245.png"}
							projectType="Add-On"
							projectDescription="First Add-On that I developed (with a help of Minecraft Addon Creator Mobile, yeah I regret that.)"
							/>
						</a>

						<a href="https://mcpedl.com/bedrock-iq-map/" target="_blank">
							<ProjectGrid
							projectName="Bedrock IQ"
							projectImage={"https://st2.mcpedl.com/submissions/52558/100/bedrock-iq_1-520x245.png"}
							projectType="World"
							projectDescription="Welcome to Minecraft Bedrock IQ Test (MBI). In this map, you will given 70 Questions + 1 Bonus Question. Your quest is complete this quiz with no cheating. FYI, this map is when I got famous for the first time."
							/>
						</a>

						<a href="https://mcpedl.com/range-battle-map/" target="_blank">
							<ProjectGrid
							projectName="Range Battle 1.3"
							projectImage={"https://st2.mcpedl.com/submissions/43110/103/screenshot20210622091329059commojangminecraftpe_1-520x245.png"}
							projectType="World"
							projectDescription="Are you bored with previous minigames? Well, I just released a very good minigames for as many people as possible?. It's called Range Battle."
							/>
						</a>
					</div>
				</section>
				<section id="about" className={`py-20 px-6 max-w-6xl mx-auto fade-up ${isVisible ? "show" : ""}`}>
					{/* Judul Section dengan aksen garis bawah minimalis */}
					<div className="flex flex-col items-center mb-10 text-center">
						<h2 className="text-3xl font-bold text-slate-800 dark:text-slate-200">About Me</h2>
						<div className="w-12 h-0.75 bg-linear-to-r from-blue-500 to-indigo-500 mt-2 rounded-full" />
					</div>

					{/* Main Grid Card: Diubah ke 6 kolom di desktop agar bagi 3-nya presisi (2-2-2) */}
					<div className="grid grid-cols-1 md:grid-cols-6 gap-6 items-stretch">
						{/* ================= KOTAK 1: BIOGRAPHY (2/6 Kolom) ================= */}
						<div className="md:col-span-2 p-6 flex flex-col justify-between bg-white/10 dark:bg-gray-800/40 border border-gray-300/30 dark:border-gray-700/50 rounded-xl backdrop-blur-md shadow-xl text-left">
							<div className="space-y-4">
								<div className="space-y-1">
									<p className="text-xs uppercase tracking-widest text-blue-500 dark:text-blue-400 font-bold">Biography</p>
									<h3 className="text-xl font-bold text-slate-900 dark:text-white">The Developer</h3>
								</div>
								<p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
									I'm <span className="font-semibold text-slate-900 dark:text-white">18 years old</span>, an Indonesian self-taught developer
									who learns everything from the internet and official documentations.
								</p>
								<p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
									Can speak Indonesian and English fluently, with a touch of basic Japanese.
								</p>
							</div>

							<div className="mt-6 pt-4 border-t border-gray-300/30 dark:border-gray-700/30">
								<p className="text-xs text-slate-500 dark:text-slate-400">Currently working at:</p>
								<p className="font-bold text-transparent bg-clip-text bg-linear-to-r from-red-500 to-orange-500">Red Eagle Studios</p>
								<p className="text-[11px] text-slate-400 dark:text-slate-500">(Minecraft Official Partner)</p>
							</div>
						</div>

						{/* ================= KOTAK 2: CORE CAPABILITIES (2/6 Kolom) ================= */}
						<div className="md:col-span-2 p-6 flex flex-col justify-between bg-white/10 dark:bg-gray-800/40 border border-gray-300/30 dark:border-gray-700/50 rounded-xl backdrop-blur-md shadow-xl text-left">
							<div className="space-y-4">
								<div className="space-y-1">
									<p className="text-xs uppercase tracking-widest text-indigo-500 dark:text-indigo-400 font-bold">Capabilities</p>
									<h3 className="text-xl font-bold text-slate-900 dark:text-white">Minecraft & Web</h3>
								</div>
								<p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
									My main expertise lies heavily in full-stack{" "}
									<span className="font-semibold text-slate-900 dark:text-white">Minecraft Add-Ons Creation</span>. I handle everything
									independently—from scripting APIs and complex JSON structures to custom models and custom particles.
								</p>
								<p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
									Aside from gaming ecosystems, I build responsive website Front-Ends using modern web stacks.
								</p>
							</div>

							<div className="mt-6 pt-4 border-t border-gray-300/30 dark:border-gray-700/30 flex justify-between items-center text-xs text-slate-500 dark:text-slate-400">
								<span>Puzzle Solver</span>
								<span className="font-mono text-[10px] text-slate-400/50 dark:text-slate-500/30 select-none">[cipher_pending...]</span>
							</div>
						</div>

						{/* ================= KOTAK 3: SOCIAL MEDIA / CONTACT (2/6 Kolom) ================= */}
						<div className="md:col-span-2 p-6 flex flex-col justify-between bg-white/10 dark:bg-gray-800/40 border border-gray-300/30 dark:border-gray-700/50 rounded-xl backdrop-blur-md shadow-xl text-left">
							<div className="space-y-4">
								<div className="space-y-1">
									<p className="text-xs uppercase tracking-widest text-emerald-500 dark:text-emerald-400 font-bold">Connect</p>
									<h3 className="text-xl font-bold text-slate-900 dark:text-white">Find Me On</h3>
								</div>

								{/* List Link Media Sosial */}
								<div className="space-y-3 pt-2">
									{/* Discord Item */}
									<a
										href="https://discord.com/users/596569860654366736" // Ganti dengan link Discord server-mu atau ID
										target="_blank"
										rel="noreferrer"
										className="flex items-center justify-between p-3 rounded-lg bg-gray-200/50 dark:bg-gray-700/30 hover:bg-indigo-500/10 hover:border-indigo-500/40 border border-transparent transition group"
									>
										<span className="text-sm font-medium text-slate-800 dark:text-slate-200 group-hover:text-indigo-500 dark:group-hover:text-indigo-400 transition">
											Discord DM
										</span>
										<span className="text-xs text-slate-400 group-hover:text-indigo-500 transition">→</span>
									</a>

									{/* GitHub Item */}
									<a
										href="https://github.com/explhd"
										target="_blank"
										rel="noreferrer"
										className="flex items-center justify-between p-3 rounded-lg bg-gray-200/50 dark:bg-gray-700/30 hover:bg-slate-800/20 dark:hover:bg-white/10 hover:border-slate-400 border border-transparent transition group"
									>
										<span className="text-sm font-medium text-slate-800 dark:text-slate-200 dark:group-hover:text-white transition">
											GitHub Profile
										</span>
										<span className="text-xs text-slate-400 dark:group-hover:text-white transition">→</span>
									</a>

									{/* YouTube Item */}
									<a
										href="https://youtube.com/@ExplHD"
										target="_blank"
										rel="noreferrer"
										className="flex items-center justify-between p-3 rounded-lg bg-gray-200/50 dark:bg-gray-700/30 hover:bg-red-200 dark:hover:bg-red-600/10 hover:border-slate-400 border border-transparent transition group"
									>
										<span className="text-sm font-medium text-slate-800 dark:text-slate-200 group-hover:text-red-600 dark:group-hover:text-red-400 transition">
											Youtube
										</span>
										<span className="text-xs text-slate-400 dark:group-hover:text-red-600 transition">→</span>
									</a>
								</div>
							</div>

							{/* Status Ketersediaan Kerja */}
							<div className="mt-6 pt-4 border-t border-gray-300/30 dark:border-gray-700/30 flex items-center gap-2">
								<div className="w-2 h-2 rounded-full bg-green-500"/>
								<span className="text-xs font-medium text-green-600 dark:text-green-400">Open to Commissions & Offers</span>
							</div>
						</div>
					</div>
				</section>
				<Footer />
			</div>
		</Router>
	);
}

export default App;
