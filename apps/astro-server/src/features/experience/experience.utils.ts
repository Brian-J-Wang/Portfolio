import type { ExperienceType, TimelineEntry } from "./experience.types";

export function getUniqueFields(entries: TimelineEntry[]): string[] {
	const fieldSet = new Set<string>();

	for (const entry of entries) {
		for (const field of entry.fields) {
			fieldSet.add(field);
		}
	}

	return [...fieldSet].sort((a, b) => a.localeCompare(b));
}

export type TimelineFilterOptions = {
	activeTypes: ReadonlySet<ExperienceType>;
	activeFields: ReadonlySet<string>;
};

export function filterTimelineEntries(
	entries: TimelineEntry[],
	{ activeTypes, activeFields }: TimelineFilterOptions,
): TimelineEntry[] {
	return entries.filter((entry) => {
		if (!activeTypes.has(entry.type)) {
			return false;
		}

		if (activeFields.size === 0) {
			return true;
		}

		return entry.fields.some((field) => activeFields.has(field));
	});
}
