import { useDownloads } from "../hooks/useDownloads";

function FeaturedProject({ name, type, downloads: staticDownloads, image, description, built, gallery, links, url }) {
	const downloads = useDownloads(url, staticDownloads);
	return (
		<div className="bg-black/10 dark:bg-white/10 rounded-xl overflow-hidden">
			<div className="grid lg:grid-cols-2">
				<a href={url} target="_blank" rel="noreferrer">
					<img src={image} alt={name} className="w-full h-full aspect-video object-cover" />
				</a>
				<div className="p-6 flex flex-col gap-3">
					<div className="flex flex-wrap items-center gap-3">
						<h3 className="text-2xl font-semibold text-slate-800 dark:text-white">{name}</h3>
						<span className="bg-red-600 rounded-xl px-3 text-gray-200">{type}</span>
						<span className="text-sm text-slate-500 dark:text-slate-400">{downloads} downloads on CurseForge</span>
					</div>
					<p className="text-gray-600 dark:text-gray-300">{description}</p>
					<div>
						<h4 className="text-sm font-semibold text-slate-500 dark:text-slate-400 mb-2">What I built for it</h4>
						<ul className="list-disc pl-5 space-y-1 text-sm text-gray-600 dark:text-gray-300">
							{built.map((line) => (
								<li key={line}>{line}</li>
							))}
						</ul>
					</div>
					<div className="mt-auto pt-2 flex flex-wrap gap-2">
						{links.map((link) => (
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
			<div className="grid grid-cols-3 sm:grid-cols-6 gap-2 p-4 border-t border-gray-300/30 dark:border-gray-700/40">
				{gallery.map((item) => (
					<figure key={item.name} className="flex flex-col items-center gap-1">
						<img src={item.image} alt={item.name} className="h-24 w-full object-contain" />
						<figcaption className="text-xs text-slate-500 dark:text-slate-400 text-center">{item.name}</figcaption>
					</figure>
				))}
			</div>
		</div>
	);
}

export default FeaturedProject;
