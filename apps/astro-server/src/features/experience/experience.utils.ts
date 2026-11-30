import type {
	ExperienceType,
	TimelineEntriesByYear,
} from "./experience.types";

export type TimelineFilterOptions = {
	activeTypes: ReadonlySet<ExperienceType>;
};

export function filterTimelineEntries(
	entriesByYear: TimelineEntriesByYear,
	{ activeTypes }: TimelineFilterOptions,
): TimelineEntriesByYear {
	const filtered: TimelineEntriesByYear = {};

	for (const [year, entries] of Object.entries(entriesByYear)) {
		const matching = entries.filter((entry) => activeTypes.has(entry.type));

		if (matching.length > 0) {
			filtered[year] = matching;
		}
	}

	return filtered;
}
