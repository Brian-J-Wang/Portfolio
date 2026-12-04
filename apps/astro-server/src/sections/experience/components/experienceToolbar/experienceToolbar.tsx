import clsx from "clsx";
import type React from "react";
import Text from "@/components/ui/text";
import type { DetailLevel } from "@/features/experience/experience.types";
import styles from "./experienceToolbar.module.css";

const detailOptions: DetailLevel[] = ["compact", "detailed", "full"];

type ExperienceToolbarProps = {
	detailLevel: DetailLevel;
	onDetailLevelChange: (level: DetailLevel) => void;
	showEducation: boolean;
	onToggleEducation: (show: boolean) => void;
};

const ExperienceToolbar: React.FC<ExperienceToolbarProps> = ({
	detailLevel,
	onDetailLevelChange,
	showEducation,
	onToggleEducation,
}) => {
	const activeIndex = detailOptions.indexOf(detailLevel);

	return (
		<div className="flex flex-col gap-5 pl-8">
			<div className="flex items-center gap-24">
				<Text as="span" variant="eyebrow" tone="muted">
					Detail Level
				</Text>
				<div
					role="radiogroup"
					aria-label="Experience detail level"
					className={clsx(
						styles.experienceToolbar__group,
						"flex flex-1 items-center gap-0.5 p-0.5",
					)}>
					{detailOptions.map((option, index) => {
						const isFilled = index <= activeIndex;
						const isSelected = detailLevel === option;

						return (
							<button
								key={option}
								type="button"
								role="radio"
								aria-checked={isSelected}
								aria-label={option}
								title={option}
								onClick={() => onDetailLevelChange(option)}
								className={clsx(
									styles.experienceToolbar__segment,
									isFilled &&
										styles[
											"experienceToolbar__segment--filled"
										],
									"flex-1 p-0",
								)}
							/>
						);
					})}
				</div>
			</div>

			<label className="flex cursor-pointer items-center justify-between gap-4 select-none">
				<Text as="span" variant="eyebrow" tone="muted">
					Show Education
				</Text>
				<div
					className={clsx(
						styles["experienceToolbar__checkbox-wrapper"],
						"flex h-6 w-6 items-center justify-center p-1",
					)}>
					<input
						type="checkbox"
						checked={showEducation}
						onChange={(e) => onToggleEducation(e.target.checked)}
						className="sr-only"
					/>
					<span
						aria-hidden="true"
						className={clsx(
							styles.experienceToolbar__checkboxFill,
							showEducation &&
								styles[
									"experienceToolbar__checkboxFill--checked"
								],
							"h-full w-full",
						)}
					/>
				</div>
			</label>
		</div>
	);
};

export default ExperienceToolbar;
