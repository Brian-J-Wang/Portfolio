export type DetailLevel = "compact" | "detailed" | "full";

export type ExperienceType = "work" | "education";

export type ProjectLink = {
	label: string;
	href: string;
};

type BaseTimelineEntry = {
	id: string;
	type: ExperienceType;
	period: string;
	startDate: string; // ISO YYYY-MM for deterministic sorting
	endDate?: string; // Omit for "Present"
	location?: string;
	summary: string;
	techStack: string[];
	highlights: string[];
	links?: ProjectLink[];
};

export type WorkEntry = BaseTimelineEntry & {
	type: "work";
	role: string;
	company: string;
};

export type EducationEntry = BaseTimelineEntry & {
	type: "education";
	degree: string;
	institution: string;
	honors?: string;
};

export type TimelineEntry = WorkEntry | EducationEntry;

export type TimelineEntriesByYear = Record<string, TimelineEntry[]>;
