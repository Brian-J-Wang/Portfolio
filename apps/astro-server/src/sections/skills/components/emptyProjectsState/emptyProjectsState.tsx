import clsx from "clsx";
import styles from "./emptyProjectsState.module.css";

type EmptyProjectsStateProps = {
	onClearFilters: () => void;
};

const EmptyProjectsState: React.FC<EmptyProjectsStateProps> = ({
	onClearFilters,
}) => {
	return (
		<div
			className={clsx(
				"flex flex-col items-center gap-4 py-12 px-6",
				styles.emptyState,
			)}
		>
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
				className={clsx("px-4 py-1.5", styles.emptyState__button)}
			>
				Clear all filters
			</button>
		</div>
	);
};

export default EmptyProjectsState;
