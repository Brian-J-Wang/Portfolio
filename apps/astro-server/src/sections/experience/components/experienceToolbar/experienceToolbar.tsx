import clsx from "clsx";
import type React from "react";
import type { DetailLevel } from "@/features/experience/experience.types";
import styles from "./experienceToolbar.module.css";

const DETAIL_OPTIONS: { value: DetailLevel; label: string }[] = [
	{ value: "compact", label: "Compact" },
	{ value: "detailed", label: "Detailed" },
	{ value: "full", label: "Full" },
];

type ExperienceToolbarProps = {
	detailLevel: DetailLevel;
	onDetailLevelChange: (level: DetailLevel) => void;
};

const ExperienceToolbar: React.FC<ExperienceToolbarProps> = ({
	detailLevel,
	onDetailLevelChange,
}) => {
	return (
		<div className="flex flex-col gap-3">
			<span className={styles.experienceToolbar__label}>
				Detail Level
			</span>
			<div
				role="radiogroup"
				aria-label="Experience detail level"
				className={clsx(
					styles.experienceToolbar__group,
					"flex flex-wrap gap-1 p-1",
				)}
			>
				{DETAIL_OPTIONS.map((option) => {
					const isActive = detailLevel === option.value;

					return (
						<button
							key={option.value}
							type="button"
							role="radio"
							aria-checked={isActive}
							onClick={() => onDetailLevelChange(option.value)}
							className={clsx(
								styles.experienceToolbar__button,
								isActive &&
									styles["experienceToolbar__button--active"],
								"flex-1 px-3 py-1.5 text-center",
							)}
						>
							{option.label}
						</button>
					);
				})}
			</div>
		</div>
	);
};

export default ExperienceToolbar;
