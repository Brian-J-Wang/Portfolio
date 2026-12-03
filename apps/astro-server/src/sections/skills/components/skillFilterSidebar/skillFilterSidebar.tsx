import clsx from "clsx";
import { skillCategories } from "../../skills";
import TechIcon from "@/components/techIcon/techIcon";
import styles from "./skillFilterSidebar.module.css";
import Heading from "@/components/ui/heading";
import Text from "@/components/ui/text";

type SkillFilterSidebarProps = {
	activeSkills: string[];
	onToggleSkill: (skill: string) => void;
};

const SkillFilterSidebar: React.FC<SkillFilterSidebarProps> = ({
	activeSkills,
	onToggleSkill,
}) => {
	return (
		<aside className="flex w-[30%] shrink-0 flex-col gap-6 px-8">
			<Heading as="h2" tone="accent" size="display">
				Skills & Tools
			</Heading>
			<div className="flex flex-col gap-6">
				{skillCategories.map((category) => (
					<SkillGroup
						key={category.name}
						name={category.name}
						skills={category.skills}
						activeSkills={activeSkills}
						onToggleSkill={onToggleSkill}
					/>
				))}
			</div>
			<Text tone="soft" variant="bodySm">
				Click on any skill to filter projects that use it. You can
				select multiple skills and it will show projects that have all
				the selected skills.
			</Text>
		</aside>
	);
};

export default SkillFilterSidebar;

type SkillCategoryProps = {
	name: string;
	skills: string[];
	activeSkills: string[];
	onToggleSkill: (skill: string) => void;
};

const SkillGroup: React.FC<SkillCategoryProps> = ({
	name,
	skills,
	activeSkills,
	onToggleSkill,
}) => {
	return (
		<div className="flex flex-col gap-2">
			<Heading as="h3" size="sm" tone="soft">
				{name}
			</Heading>
			<div className="flex gap-4">
				{skills.map((skill) => {
					const isSelected = activeSkills.includes(skill);
					const isInactive = activeSkills.length > 0 && !isSelected;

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
			</div>
		</div>
	);
};
