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
		<div className={className}>
			<h2 className={clsx(styles.title, "mb-4 text-center text-5xl")}>
				{children}
			</h2>
			{subtitle && <p className={styles.subtitle}>{subtitle}</p>}
		</div>
	);
};

export default SectionTitle;
