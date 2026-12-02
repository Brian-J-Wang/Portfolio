import clsx from "clsx";
import type React from "react";
import type { DetailLevel } from "@/features/experience/experience.types";
import styles from "./experienceToolbar.module.css";

const detailOptions: DetailLevel[] = ["compact", "detailed", "full"];

type ExperienceToolbarProps = {
	detailLevel: DetailLevel;
	onDetailLevelChange: (level: DetailLevel) => void;
};

const ExperienceToolbar: React.FC<ExperienceToolbarProps> = ({
	detailLevel,
	onDetailLevelChange,
}) => {
	return (
		<div className="flex flex-col gap-3 pl-8">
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
				{detailOptions.map((option) => {
					const isActive = detailLevel === option;

					return (
						<button
							key={option}
							type="button"
							role="radio"
							aria-checked={isActive}
							onClick={() => onDetailLevelChange(option)}
							className={clsx(
								styles.experienceToolbar__button,
								isActive &&
									styles["experienceToolbar__button--active"],
								"flex-1 px-3 py-1.5 text-center",
							)}
						>
							{option}
						</button>
					);
				})}
			</div>
		</div>
	);
};

export default ExperienceToolbar;
