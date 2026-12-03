import styles from "./styles.module.css";
import clsx from "clsx";
import type { Project } from "@/features/projects/project.types";
import useList from "@/hooks/useList";
import ProjectCarousel from "./projectCarousel/projectCarousel";
import SkillFilterSidebar from "./skillFilterSidebar/skillFilterSidebar";

type SkillDisplayProps = {
	projects?: Project[];
};

const SkillDisplay: React.FC<SkillDisplayProps> = ({ projects = [] }) => {
	const { list: activeSkills, toggle, clear } = useList<string>([]);

	const filteredProjects =
		activeSkills.length === 0
			? projects
			: projects.filter((project) =>
					project?.project_metadata?.tech_stack?.some((tech) =>
						activeSkills.some(
							(skill) =>
								skill.toLowerCase() === tech.toLowerCase(),
						),
					),
				);

	return (
		<div className="flex flex-row items-start gap-8">
			<SkillFilterSidebar
				activeSkills={activeSkills}
				onToggleSkill={toggle}
			/>

			<div className="flex w-full min-w-0 flex-1 flex-col gap-6">
				{filteredProjects.length === 0 ? (
					<EmptyProjectsState onClearFilters={clear} />
				) : (
					<ProjectCarousel projects={filteredProjects} />
				)}
			</div>
		</div>
	);
};

type EmptyProjectsStateProps = {
	onClearFilters: () => void;
};

const EmptyProjectsState: React.FC<EmptyProjectsStateProps> = ({
	onClearFilters,
}) => {
	return (
		<div
			className={clsx(
				"flex flex-col items-center gap-4 px-6 py-12",
				styles.emptyState,
			)}>
			<div className="flex flex-col gap-1">
				<p className={styles.emptyState__title}>
					No projects match the selected skills.
				</p>
				<p className={styles.emptyState__description}>
					Try choosing another skill or reset the active filter.
				</p>
			</div>
			<button
				type="button"
				onClick={onClearFilters}
				className={clsx("px-4 py-1.5", styles.emptyState__button)}>
				Clear all filters
			</button>
		</div>
	);
};

export default SkillDisplay;
