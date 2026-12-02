import clsx from "clsx";
import { ExternalLink } from "lucide-react";
import type React from "react";
import TechIcon from "@/components/techIcon/techIcon";
import type {
	DetailLevel,
	TimelineEntry,
} from "@/features/experience/experience.types";
import styles from "./timelineItem.module.css";
import Text from "@/components/ui/text";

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

	return (
		<li>
			<article className="w-full">
				<header className="flex flex-col sm:flex-row items-start justify-between gap-2 sm:gap-4 mb-2 ">
					<div>
						<Text as="h3" bold>
							{title}
						</Text>
						<Text tone="soft">
							{organization}
							{` · `}
							{entry.location && (
								<Text as="span" tone="muted">
									{entry.location}
								</Text>
							)}
						</Text>
					</div>
					<Text tone="soft" className="shrink-0 whitespace-nowrap">
						{entry.period}
					</Text>
				</header>

				{showDetailed && (
					<div id={`timeline-details-${entry.id}`}>
						{!isWork && entry.honors && (
							<Text tone="soft" className="m-0 mb-3.5">
								{entry.honors}
							</Text>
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

						<Text tone="soft">{entry.summary}</Text>

						{showFull && entry.highlights.length > 0 && (
							<ul className="list-none flex flex-col gap-2 m-0 p-0 mb-3">
								{entry.highlights.map((highlight) => (
									<li
										key={highlight}
										className="flex items-start gap-3"
									>
										<span
											className={clsx(
												styles.timelineItem__bullet,
												"shrink-0 w-1.5 h-1.5 mt-2",
											)}
											aria-hidden="true"
										/>
										<Text as="span" tone="soft">
											{highlight}
										</Text>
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
			</article>
		</li>
	);
};

export default TimelineItem;
