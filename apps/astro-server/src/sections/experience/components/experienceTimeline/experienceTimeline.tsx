import clsx from "clsx";
import { useState } from "react";
import type React from "react";
import type {
	DetailLevel,
	ExperienceType,
	TimelineEntriesByYear,
	TimelineEntry,
} from "@/features/experience/experience.types";
import { filterTimelineEntries } from "@/features/experience/experience.utils";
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
	const [showEducation, setShowEducation] = useState(true);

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

	const activeTypes = new Set<ExperienceType>(
		showEducation ? ["work", "education"] : ["work"],
	);
	const filteredEntriesByYear = filterTimelineEntries(entriesByYear, {
		activeTypes,
	});

	return (
		<div className="flex w-full flex-col items-start gap-6 md:flex-row md:gap-12">
			<aside
				className="w-full flex-[1_1_30%] md:sticky md:top-24 md:w-auto"
				aria-label="Experience controls">
				<ExperienceToolbar
					detailLevel={detailLevel}
					onDetailLevelChange={handleDetailLevelChange}
					showEducation={showEducation}
					onToggleEducation={setShowEducation}
				/>
			</aside>

			<ol className="flex flex-[1_1_70%] list-none flex-col gap-8 px-8">
				{Object.entries(filteredEntriesByYear).map(
					([year, entries]) => (
						<ExperienceTimelineGroup
							key={year}
							year={year}
							entries={entries}
							detailLevel={detailLevel}
							expandedIds={expandedIds}
							onToggleExpand={handleToggleExpand}
						/>
					),
				)}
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
				)}>
				{year}
			</span>
			<ol className="flex flex-col gap-6">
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
