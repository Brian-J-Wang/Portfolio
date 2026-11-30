import clsx from "clsx";
import { useState } from "react";
import type React from "react";
import type {
	DetailLevel,
	TimelineEntriesByYear,
	TimelineEntry,
} from "@/features/experience/experience.types";
import ExperienceToolbar from "../experienceToolbar/experienceToolbar";
import TimelineItem from "../timelineItem/timelineItem";
import styles from "./experienceTimeline.module.css";

type ExperienceTimelineProps = {
	entriesByYear: TimelineEntriesByYear;
};

const ExperienceTimeline: React.FC<ExperienceTimelineProps> = ({
	entriesByYear,
}) => {
	const [detailLevel, setDetailLevel] = useState<DetailLevel>("detailed");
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

	return (
		<div className="flex flex-col md:flex-row gap-6 md:gap-12 w-full items-start">
			<aside
				className="w-full md:w-auto md:sticky md:top-24 flex-[1_1_30%]"
				aria-label="Experience controls"
			>
				<ExperienceToolbar
					detailLevel={detailLevel}
					onDetailLevelChange={handleDetailLevelChange}
				/>
			</aside>

			<ol className="list-none flex flex-col gap-8 flex-[1_1_70%] px-8">
				{Object.entries(entriesByYear).map(([year, entries]) => (
					<ExperienceTimelineGroup
						key={year}
						year={year}
						entries={entries}
						detailLevel={detailLevel}
						expandedIds={expandedIds}
						onToggleExpand={handleToggleExpand}
					/>
				))}
			</ol>
		</div>
	);
};

export default ExperienceTimeline;

type ExperienceTimelineGroupProps = {
	year: string;
	entries: TimelineEntry[];
	detailLevel?: DetailLevel;
	expandedIds: ReadonlySet<string>;
	onToggleExpand: (id: string) => void;
};

function ExperienceTimelineGroup({
	year,
	entries,
	detailLevel = "detailed",
	expandedIds,
	onToggleExpand,
}: ExperienceTimelineGroupProps) {
	return (
		<li className={"flex flex-col gap-4"}>
			<span
				className={clsx(
					styles.experienceTimeline__yearLabel,
					"flex items-center gap-4",
				)}
			>
				{year}
			</span>
			<ol className="flex flex-col gap-8">
				{entries.map((entry) => (
					<TimelineItem
						key={entry.id}
						entry={entry}
						detailLevel={detailLevel}
						isExpanded={expandedIds.has(entry.id)}
						onToggleExpand={onToggleExpand}
					/>
				))}
			</ol>
		</li>
	);
}
