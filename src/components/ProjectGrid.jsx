import { useDownloads } from "../hooks/useDownloads";

const TAG_COLORS = {
	"Add-On": "bg-red-600",
	World: "bg-green-600",
};

const HOSTS = {
	"www.curseforge.com": "CurseForge",
	"mcpedl.com": "MCPEDL",
	"www.mediafire.com": "MediaFire",
};

function ProjectGrid({ name, image, type, description, url, links, downloads: staticDownloads }) {
	const downloads = useDownloads(url, staticDownloads);
	const buttons = links ?? [{ label: HOSTS[new URL(url).hostname] ?? "Open", url }];
	return (
		<div className="project h-full flex flex-col bg-black/10 dark:bg-white/10 rounded-xl overflow-hidden">
			<a href={url} target="_blank" rel="noreferrer">
				<img src={image} alt={name} className="w-full aspect-video object-cover" />
			</a>
			<div className="p-4 flex flex-col gap-2 grow">
				<h3 className="text-xl font-semibold text-slate-800 dark:text-white">{name}</h3>
				<div className="flex flex-wrap items-center gap-3">
					<span className={`${TAG_COLORS[type]} rounded-xl px-3 text-gray-200`}>{type}</span>
					{downloads && <span className="text-sm text-slate-500 dark:text-slate-400">{downloads} downloads</span>}
				</div>
				<p className="text-gray-600 dark:text-gray-300">{description}</p>
				<div className="mt-auto pt-2 flex flex-wrap gap-2">
					{buttons.map((link) => (
						<a
							key={link.url}
							href={link.url}
							target="_blank"
							rel="noreferrer"
							className="px-3 py-1.5 rounded-lg text-sm font-medium bg-gray-200/60 dark:bg-gray-700/50 text-slate-800 dark:text-slate-200 hover:bg-blue-500 hover:text-white dark:hover:bg-blue-500 transition"
						>
							{link.label}
						</a>
					))}
				</div>
			</div>
		</div>
	);
}

export default ProjectGrid;
