import imagePhantasm from "../assets/phantasm.jpg";
import render_auric_automaton from "../assets/phantasm/auric_automaton.png";
import render_polaris from "../assets/phantasm/polaris.png";
import render_interpolaris from "../assets/phantasm/interpolaris.png";
import render_soul_of_nature from "../assets/phantasm/soul_of_nature.png";
import render_interstellaris from "../assets/phantasm/interstellaris.png";
import render_xeonnite_blaster_mk3 from "../assets/phantasm/xeonnite_blaster_mk3.png";
import imageTpsCounter from "../assets/advanced-tps-counter.jpg";
import imageFates from "../assets/the-fates-intertwined.png";

export const featured = {
	name: "Phantasm",
	type: "Add-On",
	downloads: "35.5K",
	url: "https://www.curseforge.com/minecraft-bedrock/addons/phantasm",
	image: imagePhantasm,
	links: [
		{ label: "2.0 trailer", url: "https://youtu.be/isSCpN6PlK8" },
		{ label: "Wiki", url: "https://explhd.github.io/phantasm-wiki/" },
		{ label: "CurseForge", url: "https://www.curseforge.com/minecraft-bedrock/addons/phantasm" },
	],
	description:
		"My main project. It adds a boss-to-boss journey on top of vanilla survival, from an altar at the bottom of the ocean to an arena in another dimension. Version 2.0 is out now, the biggest update so far: 5 new areas, 5 new bosses and mini-bosses, a rebuilt final boss, 4 new Legendary weapons and 4 new tiers of armor and tools.",
	built: [
		"The Auric Automaton, the current final boss: two scripted phases, a blade it forges mid-fight that only a parry survives, and its own arena dimension",
		"Bosses with scripted phases, telegraphed attacks and camera cutscenes",
		"Weapons with combos, parry and switchable skills, shown on a custom skill HUD",
		"Enemies on vanilla AI with their own models, animations and attacks",
		"Biomes, dungeons and a sky fortress assembled from jigsaw pieces by script",
		"JSON UI for the Guidebook, the skill HUD and boss warnings",
		"Models and animations in Blockbench, plus custom particles",
		"A wiki generated straight from the pack data, with 3D renders of every model",
	],
	gallery: [
		{ name: "Auric Automaton", image: render_auric_automaton },
		{ name: "Polaris", image: render_polaris },
		{ name: "Soul of Nature", image: render_soul_of_nature },
		{ name: "Interpolaris", image: render_interpolaris },
		{ name: "Interstellaris", image: render_interstellaris },
		{ name: "Xeonnite Blaster MK.III", image: render_xeonnite_blaster_mk3 },
	],
};

export const projects = [
	{
		name: "Advanced TPS Counter",
		type: "Add-On",
		downloads: "1.2K",
		url: "https://www.curseforge.com/minecraft-bedrock/addons/lightweight-tps-counter",
		image: imageTpsCounter,
		links: [
			{ label: "CurseForge", url: "https://www.curseforge.com/minecraft-bedrock/addons/lightweight-tps-counter" },
			{ label: "GitHub", url: "https://github.com/ExplHD/bedrock-tps-counter" },
		],
		description:
			"Live TPS on your actionbar, chat alerts when the server lags or spikes, and a /tpsdiag report with averages, tick loss and entity counts. Behavior pack only, so it runs on worlds, Realms and BDS. It replaced my old Lightweight TPS Counter.",
	},
	{
		name: "The Fates Intertwined",
		type: "Add-On",
		downloads: "20.4K",
		url: "https://www.curseforge.com/minecraft-bedrock/addons/the-fates-intertwined",
		image: imageFates,
		description: "New weapons, a reworked boss fight and a few new bosses.",
	},
];

export const earlier = [
	{ name: "Bedrock IQ", type: "World", url: "https://mcpedl.com/bedrock-iq-map/", description: "A quiz map with 70 questions and 1 bonus question. Finish it without cheating. This is the map that first got people to notice me." },
	{ name: "Range Battle 1.3", type: "World", url: "https://mcpedl.com/range-battle-map/", description: "A minigame map built to fit as many players as possible." },
	{ name: "Nova Parkour v1.1", type: "World", url: "https://mcpedl.com/nova-parkour-adventure-map-1/", description: "A parkour map I made back when I was starting to learn add-ons." },
	{ name: "Legends of Hex", type: "Add-On", url: "https://www.mediafire.com/file/gsqj5gs7ximpl1m/Hex_V1.0.0.mcaddon/file", description: "My first add-on, made with Minecraft Addon Creator on mobile. Yeah, I regret that." },
];
