import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import styles from "./projectCard.module.css";
import ConcaveRadius from "@/components/concaveRadius/concaveRadius";
import TechIcon from "@/components/techIcon/techIcon";
import type { ProjectData } from "@/features/projects/project.types";
import IconLink from "@/components/IconLink/IconLink";
import Text from "@/components/ui/text";

type ProjectCardProps = {
	projectData: ProjectData;
};

const ProjectCard: React.FC<ProjectCardProps> = ({ projectData }) => {
	const titleContainerRef = useRef<HTMLDivElement>(null);
	const titleRef = useRef<HTMLHeadingElement>(null);
	const [overflowDistance, setOverflowDistance] = useState(0);

	useEffect(() => {
		const container = titleContainerRef.current;
		const title = titleRef.current;
		if (!container || !title) return;

		const measure = () => {
			const overflow = Math.ceil(
				title.scrollWidth - container.clientWidth,
			);
			setOverflowDistance(overflow > 0 ? overflow : 0);
		};

		measure();
		const observer = new ResizeObserver(measure);
		observer.observe(container);
		observer.observe(title);

		return () => observer.disconnect();
	}, [projectData.name]);

	const marqueeStyle =
		overflowDistance > 0
			? ({
					"--marquee-distance": `${overflowDistance}px`,
					"--marquee-duration": `${Math.max(4, overflowDistance / 35)}s`,
				} as React.CSSProperties)
			: undefined;

	return (
		<div
			className={clsx(
				styles.projectCard,
				"flex flex-col justify-end relative overflow-hidden w-full h-full min-h-0",
			)}
		>
			<div
				className={clsx(
					styles.projectCard__background,
					"absolute top-0 left-0 w-full h-full z-0",
				)}
			/>
			<div className="relative z-10 w-full">
				<div className="flex justify-between items-center">
					<div
						ref={titleContainerRef}
						className="flex-1 min-w-0 overflow-hidden"
					>
						<h3
							ref={titleRef}
							style={marqueeStyle}
							className={clsx(
								styles.projectCard__title,
								overflowDistance > 0 &&
									styles["projectCard__title--marquee"],
								"inline-block whitespace-nowrap px-6",
							)}
						>
							{projectData.name}
						</h3>
					</div>
					{projectData.links && (
						<div className="flex justify-end items-end shrink-0 relative">
							<ConcaveRadius
								anchor="bottomRight"
								className="absolute bottom-0 -left-4"
							/>
							<div
								className={clsx(
									styles.projectCard__links,
									"flex justify-end gap-1.5 p-2",
								)}
							>
								{projectData.links.map((link) => (
									<IconLink
										key={link.href}
										href={link.href}
										type={link.link_type}
									/>
								))}
							</div>
						</div>
					)}
				</div>

				<div
					className={clsx(styles.projectCard__body, "pt-6 px-8 pb-6")}
				>
					<div className="flex flex-col justify-between">
						<div>
							<div className="flex flex-wrap gap-1.5 mb-3">
								{projectData.tech_stack.map((tech) => (
									<TechIcon
										key={tech}
										variant="chip"
										name={tech}
										size="sm"
										showName
									/>
								))}
							</div>
							<Text
								tone="soft"
								className={clsx(
									styles.projectCard__description,
								)}
							>
								{projectData.description}
							</Text>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default ProjectCard;
