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
		<li>
			<article className="w-full">
				<header className="flex flex-col sm:flex-row items-start justify-between gap-2 sm:gap-4 mb-2 ">
					<div>
						<h3 className={clsx(styles.timelineItem__title)}>
							{title}
						</h3>
						<p
							className={clsx(
								styles.timelineItem__organization,
								"m-0",
							)}
						>
							{organization}
							{entry.location && (
								<span className={styles.timelineItem__location}>
									&nbsp;·&nbsp;{entry.location}
								</span>
							)}
						</p>
					</div>
					<span
						className={clsx(
							styles.timelineItem__period,
							"shrink-0 whitespace-nowrap",
						)}
					>
						{entry.period}
					</span>
				</header>

				{showDetailed && (
					<>
						{!isWork && entry.honors && (
							<p
								className={clsx(
									styles.timelineItem__honors,
									"m-0 mb-3.5",
								)}
							>
								{entry.honors}
							</p>
						)}

						<p className={styles.timelineItem__summary}>
							{entry.summary}
						</p>

						{entry.techStack.length > 0 && (
							<div className="flex flex-wrap gap-2">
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
