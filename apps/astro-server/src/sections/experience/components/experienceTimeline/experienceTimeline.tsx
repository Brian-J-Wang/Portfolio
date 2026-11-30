import clsx from "clsx";
import type React from "react";
import type {
	DetailLevel,
	TimelineEntriesByYear,
	TimelineEntry,
} from "@/features/experience/experience.types";
import TimelineItem from "../timelineItem/timelineItem";
import styles from "./experienceTimeline.module.css";

type ExperienceTimelineProps = {
	entriesByYear: TimelineEntriesByYear;
};

const ExperienceTimeline: React.FC<ExperienceTimelineProps> = ({
	entriesByYear,
}) => {
	return (
		<div className="flex gap-6 md:gap-12 w-full items-start">
			<aside
				className="md:sticky md:top-24 flex-[1_1_30%]"
				aria-label="Experience controls"
			/>

			<ol className="list-none flex flex-col gap-8 flex-[1_1_70%] px-8">
				{Object.entries(entriesByYear).map(([year, entries]) => (
					<ExperienceTimelineGroup
						key={year}
						year={year}
						entries={entries}
						detailLevel="detailed"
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
};

function ExperienceTimelineGroup({
	year,
	entries,
	detailLevel = "detailed",
}: ExperienceTimelineGroupProps) {
	return (
		<>
			<li
				className={clsx(
					styles.experienceTimeline__yearDivider,
					"flex flex-col gap-4",
				)}
				aria-hidden="true"
			>
				<span className={styles.experienceTimeline__yearLabel}>
					{year}
				</span>
				<ol className="flex flex-col gap-8">
					{entries.map((entry) => (
						<TimelineItem
							key={entry.id}
							entry={entry}
							detailLevel={detailLevel}
						/>
					))}
				</ol>
			</li>
		</>
	);
}
