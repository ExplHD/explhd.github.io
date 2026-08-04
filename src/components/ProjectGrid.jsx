function ProjectGrid({ projectName, projectImage, projectType, projectDescription }) {
	let tagColor;
	
	if (projectType === "Add-On") {
		tagColor = "bg-red-600"
	}
	if (projectType === "World") {
		tagColor = "bg-green-600"
	}
	return (
		<>
			<div class="project bg-black/10 dark:bg-white/10 rounded-xl cursor-pointer overflow-hidden">
				<img src={ projectImage } class="w-full h-80 object-cover" />
				<div class="p-4">
					<h3 class="text-xl font-semibold text-slate-800 dark:text-white">{ projectName }</h3>
					<p class={`${tagColor} rounded-xl w-fit px-3 text-gray-200`}>{ projectType }</p>
					<p class="text-gray-600 dark:text-gray-300">
						{ projectDescription }
					</p>
				</div>
			</div>
		</>
	)
}

export default ProjectGrid;