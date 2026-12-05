import type { SvgComponent } from "astro/types";
import githubSVG from "./icons/github.svg";
import linkedinSVG from "./icons/linkedin.svg";
import siteSVG from "./icons/site.svg";

import type { PropsWithChildren } from "react";
import type { ProjectLink } from "../../features/projects/project.types";

type LinkType = ProjectLink | "linkedin";

const linkIconMap: Record<
	LinkType,
	{
		src: SvgComponent & ImageMetadata;
		alt: string;
	}
> = {
	linkedin: { src: linkedinSVG, alt: "linkedin" },
	github: { src: githubSVG, alt: "github" },
	live: { src: siteSVG, alt: "live" },
};

type LinkProps = PropsWithChildren & {
	type: LinkType;
	href: string;
};

const IconLink: React.FC<LinkProps> = ({ href, type }) => {
	const { src, alt } = linkIconMap[type];

	return (
		<a
			className="h-11 w-11 rounded-full p-2.5 transition-colors select-none hover:bg-neutral-100"
			href={href}
			target="_blank">
			<img className="h-full w-full" src={src.src} alt={alt} />
		</a>
	);
};

export default IconLink;
