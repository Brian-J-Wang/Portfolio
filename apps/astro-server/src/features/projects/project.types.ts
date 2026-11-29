import { type components } from "@/types/api";

export type Project = components["schemas"]["ProjectResponse"];

export type ProjectData = components["schemas"]["ProjectMetadata"];

export type ProjectContent = components["schemas"]["ProjectContent"];

export type ProjectLink = components["schemas"]["ProjectLinks"]["link_type"];
