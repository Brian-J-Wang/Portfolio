import clsx from "clsx";
import { ChevronDown, ChevronUp, ExternalLink } from "lucide-react";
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
	isExpanded?: boolean;
	onToggleExpand?: (id: string) => void;
};

const TimelineItem: React.FC<TimelineItemProps> = ({
	entry,
	detailLevel = "detailed",
	isExpanded = false,
	onToggleExpand,
}) => {
	const isWork = entry.type === "work";
	const title = isWork ? entry.role : entry.degree;
	const organization = isWork ? entry.company : entry.institution;
	const effectiveLevel: DetailLevel = isExpanded ? "full" : detailLevel;
	const showDetailed =
		effectiveLevel === "detailed" || effectiveLevel === "full";
	const showFull = effectiveLevel === "full";

	const hasFullOnlyContent =
		entry.highlights.length > 0 || (entry.links?.length ?? 0) > 0;
	const canExpand =
		detailLevel === "compact" ||
		(detailLevel === "detailed" && hasFullOnlyContent);
	const detailsId = `timeline-details-${entry.id}`;

	return (
		<li>
			<article className="w-full">
				<header className="flex flex-col sm:flex-row items-start justify-between gap-2 sm:gap-4 mb-2 ">
					<div>
						<h3 className={styles.timelineItem__title}>{title}</h3>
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
					<div id={detailsId}>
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

						{entry.techStack.length > 0 && (
							<div className="flex flex-wrap gap-2 mb-3">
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

						<p
							className={clsx(
								styles.timelineItem__summary,
								showFull && "mb-3",
							)}
						>
							{entry.summary}
						</p>

						{showFull && entry.highlights.length > 0 && (
							<ul className="list-none flex flex-col gap-2 m-0 p-0 mb-3">
								{entry.highlights.map((highlight) => (
									<li
										key={highlight}
										className={clsx(
											styles.timelineItem__highlight,
											"flex items-start gap-3",
										)}
									>
										<span
											className={clsx(
												styles.timelineItem__bullet,
												"shrink-0 w-1.5 h-1.5 mt-2",
											)}
											aria-hidden="true"
										/>
										<span>{highlight}</span>
									</li>
								))}
							</ul>
						)}

						{showFull && entry.links && entry.links.length > 0 && (
							<div className="flex flex-wrap gap-4 mt-2">
								{entry.links.map((link) => (
									<a
										key={link.href}
										href={link.href}
										target="_blank"
										rel="noopener noreferrer"
										className={clsx(
											styles.timelineItem__link,
											"inline-flex items-center gap-1.5",
										)}
									>
										<span>{link.label}</span>
										<ExternalLink size={14} />
									</a>
								))}
							</div>
						)}
					</div>
				)}

				{onToggleExpand && canExpand && (
					<button
						type="button"
						aria-expanded={isExpanded}
						aria-controls={detailsId}
						onClick={() => onToggleExpand(entry.id)}
						className={clsx(
							styles.timelineItem__toggle,
							"inline-flex items-center gap-1 mt-2 p-0",
						)}
					>
						<span>
							{isExpanded ? "Show less" : "Show full details"}
						</span>
						{isExpanded ? (
							<ChevronUp size={14} />
						) : (
							<ChevronDown size={14} />
						)}
					</button>
				)}
			</article>
		</li>
	);
};

export default TimelineItem;
