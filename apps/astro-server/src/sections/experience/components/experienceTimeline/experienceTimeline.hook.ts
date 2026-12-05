import { useState } from "react";
import { timelineEntries } from "@/features/experience/experience.data";
import type {
	DetailLevel,
	TimelineEntry,
} from "@/features/experience/experience.types";
import { extractDate } from "@/features/experience/experience.utils";

export function useDetailLevel(initialLevel: DetailLevel = "detailed") {
	const [detailLevel, setDetailLevel] = useState<DetailLevel>(initialLevel);
	const [expandedIds, setExpandedIds] = useState<Set<string>>(
		() => new Set(),
	);

	const handleDetailLevelChange = (nextLevel: DetailLevel) => {
		setDetailLevel(nextLevel);
		setExpandedIds(new Set());
	};

	const handleToggleExpand = (id: string) => {
		setExpandedIds((prev) => {
			const next = new Set(prev);

			if (next.has(id)) {
				next.delete(id);
			} else {
				next.add(id);
			}

			return next;
		});
	};

	return {
		detailLevel,
		expandedIds,
		handleDetailLevelChange,
		handleToggleExpand,
	};
}

export function useTimelineEntries(initialShowEducation = true) {
	const [showEducation, _setShowEducation] =
		useState<boolean>(initialShowEducation);

	const setShowEducation = (state: boolean) => {
		_setShowEducation(state);
	};

	const entriesByYear: Record<string, TimelineEntry[]> = {};
	for (const entry of timelineEntries) {
		if (!showEducation && entry.type !== "work") continue;

		const { year } = extractDate(entry.startDate);
		entriesByYear[year] ??= [];
		entriesByYear[year].push(entry);
	}

	return {
		showEducation,
		setShowEducation,
		entriesByYear,
	};
}
