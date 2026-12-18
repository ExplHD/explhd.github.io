import { useEffect, useState } from "react";

const compact = new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 });

export function useDownloads(url, fallback) {
	const [downloads, setDownloads] = useState(fallback);

	useEffect(() => {
		const path = url?.match(/^https:\/\/www\.curseforge\.com\/(.+)$/)?.[1];
		if (!path) return;
		const controller = new AbortController();
		fetch(`https://api.cfwidget.com/${path}`, { signal: controller.signal })
			.then((response) => (response.ok ? response.json() : null))
			.then((data) => {
				const total = data?.downloads?.total;
				if (typeof total === "number") setDownloads(compact.format(total));
			})
			.catch(() => {});
		return () => controller.abort();
	}, [url]);

	return downloads;
}
