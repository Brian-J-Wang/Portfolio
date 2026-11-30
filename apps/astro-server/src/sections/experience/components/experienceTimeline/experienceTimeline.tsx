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
		<div className={styles.experienceTimeline}>
			<aside
				className={styles.experienceTimeline__controls}
				aria-label="Experience controls"
			/>

			<ol className={styles.experienceTimeline__list}>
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
				className={styles.experienceTimeline__yearDivider}
				aria-hidden="true"
			>
				<span className={styles.experienceTimeline__yearLabel}>
					{year}
				</span>
				<ol>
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
