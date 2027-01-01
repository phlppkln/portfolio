import { ref } from "vue";

import type { MonicetMapData } from "@/components/playground/types/monicetInterfaces";

export interface BasemapFeature {
	type: "Feature";
	properties: {
		name?: string;
		kind?: string;
	};
	geometry: {
		type: string;
		coordinates: number[][][];
	};
}

export interface BasemapFeatureCollection {
	type: "FeatureCollection";
	features: BasemapFeature[];
}

// Module-level singleton — shared across all components on the same page.
// All three MONICET visualisations call load() in onMounted; only the first
// caller actually fetches; subsequent calls await the same promise.
const _mapData = ref<MonicetMapData | null>(null);
const _basemap = ref<BasemapFeatureCollection | null>(null);
const _error = ref<string>("");
let _loadPromise: Promise<void> | null = null;

export function useMonicetData() {
	function load(): Promise<void> {
		if (_loadPromise) return _loadPromise;

		_error.value = ""; // a retry must not show the previous failure
		_loadPromise = (async () => {
			try {
				const [mapRes, basemapRes] = await Promise.all([
					fetch("/data/playground/monicet/monicet-map-data.json"),
					fetch("/data/playground/monicet/azores.geojson"),
				]);

				if (!mapRes.ok || !basemapRes.ok) {
					throw new Error("Could not load MONICET map resources.");
				}

				_mapData.value = (await mapRes.json()) as MonicetMapData;
				_basemap.value =
					(await basemapRes.json()) as BasemapFeatureCollection;
			} catch (err) {
				_error.value =
					err instanceof Error
						? err.message
						: "Failed to load MONICET map.";
				_loadPromise = null; // allow retry on next mount
			}
		})();

		return _loadPromise;
	}

	return {
		mapData: _mapData,
		basemap: _basemap,
		error: _error,
		load,
	};
}
