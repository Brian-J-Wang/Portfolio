import clsx from "clsx";
import styles from "./styles.module.css";

interface SectionProps {
	children: React.ReactNode;
	className?: string;
}

const Section = ({ children, className }: SectionProps) => {
	return (
		<section
			className={clsx(
				"flex flex-row justify-center",
				styles.section,
				className,
			)}
		>
			{children}
		</section>
	);
};

export default Section;
