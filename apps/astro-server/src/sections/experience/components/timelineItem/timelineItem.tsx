import clsx from "clsx";
import type React from "react";
import TechIcon from "@/components/techIcon/techIcon";
import type {
	DetailLevel,
	TimelineEntry,
} from "@/features/experience/experience.types";
import styles from "./timelineItem.module.css";

type TimelineItemProps = {
	entry: TimelineEntry;
	detailLevel?: DetailLevel;
};

const TimelineItem: React.FC<TimelineItemProps> = ({
	entry,
	detailLevel = "detailed",
}) => {
	const isWork = entry.type === "work";
	const title = isWork ? entry.role : entry.degree;
	const organization = isWork ? entry.company : entry.institution;
	const showDetailed = detailLevel === "detailed" || detailLevel === "full";

	return (
		<li className={styles.timelineItem}>
			<article className={styles.timelineItem__card}>
				<header className={styles.timelineItem__header}>
					<div>
						<h3 className={styles.timelineItem__title}>{title}</h3>
						<p className={styles.timelineItem__organization}>
							{organization}
							{entry.location && (
								<span className={styles.timelineItem__location}>
									&nbsp;·&nbsp;{entry.location}
								</span>
							)}
						</p>
					</div>
					<span className={styles.timelineItem__period}>
						{entry.period}
					</span>
				</header>

				{showDetailed && (
					<>
						{!isWork && entry.honors && (
							<p className={styles.timelineItem__honors}>
								{entry.honors}
							</p>
						)}

						<p className={styles.timelineItem__summary}>
							{entry.summary}
						</p>

						{entry.techStack.length > 0 && (
							<div className={styles.timelineItem__techStack}>
								{entry.techStack.map((tech) => (
									<TechIcon
										key={tech}
										name={tech}
										showName
										size="sm"
										variant="chip"
									/>
								))}
							</div>
						)}
					</>
				)}
			</article>
		</li>
	);
};

export default TimelineItem;
