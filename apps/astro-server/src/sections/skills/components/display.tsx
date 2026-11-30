import type { Project } from "@/features/projects/project.types";
import useList from "@/hooks/useList";
import ProjectCarousel from "./projectCarousel/projectCarousel";
import SkillFilterSidebar from "./skillFilterSidebar/skillFilterSidebar";
import EmptyProjectsState from "./emptyProjectsState/emptyProjectsState";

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
		<div className="flex flex-row gap-8 items-start">
			<SkillFilterSidebar
				activeSkills={activeSkills}
				onToggleSkill={toggle}
			/>

			<div className="flex-1 min-w-0 flex flex-col gap-6 w-full">
				{filteredProjects.length === 0 ? (
					<EmptyProjectsState onClearFilters={clear} />
				) : (
					<ProjectCarousel projects={filteredProjects} />
				)}
			</div>
		</div>
	);
};

export default SkillDisplay;
