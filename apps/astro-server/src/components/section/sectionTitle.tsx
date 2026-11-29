import type { PropsWithChildren, ReactNode } from "react";
import clsx from "clsx";
import styles from "./styles.module.css";

type SectionTitleProps = PropsWithChildren<{
	subtitle?: ReactNode;
	className?: string;
}>;

const SectionTitle: React.FC<SectionTitleProps> = ({
	children,
	subtitle,
	className,
}: SectionTitleProps) => {
	return (
		<div className={clsx("mb-8", className)}>
			<h2 className={clsx(styles.title, "text-5xl text-center mb-4")}>
				{children}
			</h2>
			{subtitle && <p className={styles.subtitle}>{subtitle}</p>}
		</div>
	);
};

export default SectionTitle;
