import clsx from "clsx";
import { skillCategories } from "../../skills";
import TechIcon from "@/components/techIcon/techIcon";
import styles from "./skillFilterSidebar.module.css";
import type { PropsWithChildren } from "react";
import SectionTitle from "@/components/section/sectionTitle";

type SkillFilterSidebarProps = {
	activeSkills: string[];
	onToggleSkill: (skill: string) => void;
};

const SkillFilterSidebar: React.FC<SkillFilterSidebarProps> = ({
	activeSkills,
	onToggleSkill,
}) => {
	return (
		<aside className="shrink-0 w-[30%] space-y-8 px-8">
			<SectionTitle>Skills & Tools</SectionTitle>
			<div className="flex flex-col gap-6">
				{skillCategories.map((category) => (
					<SkillCategory category={category.name}>
						{category.skills.map((skill) => {
							const isSelected = activeSkills.includes(skill);
							const isInactive =
								activeSkills.length > 0 && !isSelected;

							return (
								<TechIcon
									variant="badge"
									size="lg"
									name={skill}
									key={skill}
									inactive={isInactive}
									className={clsx(
										styles.sidebar__badge,
										isSelected &&
											styles["sidebar__badge--selected"],
									)}
									onClick={() => onToggleSkill(skill)}
								/>
							);
						})}
					</SkillCategory>
				))}
			</div>
			<p>Click on any skill to filter projects that use it.</p>
		</aside>
	);
};

export default SkillFilterSidebar;

const SkillCategory: React.FC<
	PropsWithChildren & {
		category: string;
	}
> = ({ category, children }) => {
	return (
		<div>
			<h3 className={styles.sidebar__categoryTitle}>{category}</h3>
			<div className="flex gap-4">{children}</div>
		</div>
	);
};
