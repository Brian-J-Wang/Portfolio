import clsx from "clsx";
import type React from "react";
import ExperienceToolbar from "../experienceToolbar/experienceToolbar";
import TimelineItem from "../timelineItem/timelineItem";
import { useDetailLevel, useTimelineEntries } from "./experienceTimeline.hook";
import styles from "./experienceTimeline.module.css";

const ExperienceTimeline: React.FC = () => {
	const {
		detailLevel,
		expandedIds,
		handleDetailLevelChange,
		handleToggleExpand,
	} = useDetailLevel();

	const { showEducation, setShowEducation, entriesByYear } =
		useTimelineEntries();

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
				{Object.entries(entriesByYear).map(([year, entries]) => (
					<li key={year} className="flex flex-col gap-4">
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
									onToggleExpand={handleToggleExpand}
								/>
							))}
						</ol>
					</li>
				))}
			</ol>
		</div>
	);
};

export default ExperienceTimeline;
