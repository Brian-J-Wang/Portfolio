import type { TimelineEntriesByYear } from "./experience.types";

export const timelineEntries: TimelineEntriesByYear = {
	"2020": [
		{
			id: "work-farm-hand",
			type: "work",
			role: "Farm Hand",
			company: "Family Farm",
			period: "Summer 2020",
			startDate: "2020-06",
			endDate: "2020-08",
			location: "On-site",
			summary:
				"Assisted with daily agricultural operations, equipment maintenance, and seasonal fieldwork on a family-run farm.",
			techStack: [],
			highlights: [],
		},
		{
			id: "edu-bs-biology",
			type: "education",
			degree: "Bachelor of Science in Biology",
			institution: "Stony University",
			period: "2020 – 2024",
			startDate: "2020-09",
			endDate: "2024-05",
			location: "On-site",
			summary:
				"Completed undergraduate studies in biological sciences with a foundation in experimental research, data analysis, and scientific methodology.",
			techStack: [],
			highlights: [],
		},
	],
	"2023": [
		{
			id: "work-emt-richmond-county",
			type: "work",
			role: "Emergency Medical Technician (EMT)",
			company: "Richmond County Ambulance",
			period: "Summer 2023",
			startDate: "2023-06",
			endDate: "2023-08",
			location: "Staten Island, NY",
			summary:
				"Provided pre-hospital emergency medical care, patient transport, and rapid clinical assessment in high-pressure environments.",
			techStack: [],
			highlights: [],
		},
	],
	"2025": [
		{
			id: "edu-bs-cs",
			type: "education",
			degree: "Bachelor of Science in Computer Science",
			institution: "Western Governors University",
			period: "2025 – 2026",
			startDate: "2025-01",
			endDate: "2026-06",
			location: "Online",
			summary:
				"Completed undergraduate computer science coursework covering data structures, algorithms, software engineering, and systems design.",
			techStack: [],
			highlights: [],
		},
		{
			id: "work-medical-assistant-ophthalmology",
			type: "work",
			role: "Medical Assistant",
			company: "BingJing Roberts Ophthalmology",
			period: "October 2025 – Present",
			startDate: "2025-10",
			location: "New York City, NY",
			summary:
				"Supported ophthalmic clinical operations, patient intake, diagnostic testing, and electronic health record documentation.",
			techStack: [],
			highlights: [],
		},
	],
	"2026": [
		{
			id: "work-freelance-swe",
			type: "work",
			role: "Software Developer",
			company: "Freelance",
			period: "April 2026 – Present",
			startDate: "2026-04",
			location: "Remote",
			summary:
				"Designed and deployed full-stack web applications for small businesses and personal projects, handling everything from design to deployment.",
			highlights: [
				"Delivered client projects end-to-end, from design mockups to production",
				"Containerized apps with Docker and deployed to cloud via CI/CD pipelines",
				"Created custom Astro-based portfolio sites with dynamic content management",
			],
			techStack: ["astro", "react", "nodejs", "docker", "git"],
		},
		{
			id: "edu-ms-cs",
			type: "education",
			degree: "Master of Science in Computer Science",
			institution: "Western Governors University",
			period: "2026 – 2027 (Expected)",
			startDate: "2026-07",
			endDate: "2027-06",
			location: "Online",
			summary:
				"Pursuing graduate studies in computer science focused on advanced software architecture, distributed systems, and applied computing.",
			techStack: [],
			highlights: [],
		},
	],
};
