import type { ExperienceType } from "./experience.types";

export type TimelineFilterOptions = {
	activeTypes: ReadonlySet<ExperienceType>;
};

export function extractDate(date: string) {
	return {
		year: date.split("-")[0],
		month: date.split("-")[1],
	};
}
