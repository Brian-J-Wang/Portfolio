import { cva, type VariantProps } from "class-variance-authority";
import clsx from "clsx";
import type { ComponentPropsWithoutRef } from "react";
import styles from "./styles.module.css";

type HeadingTag = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";

const headingVariants = cva(styles.heading, {
	variants: {
		size: {
			display: styles["heading--display"],
			xl: styles["heading--xl"],
			lg: styles["heading--lg"],
			md: styles["heading--md"],
			sm: styles["heading--sm"],
		},
		tone: {
			default: styles["heading--default"],
			accent: styles["heading--accent"],
			soft: styles["heading--soft"],
		},
	},
	defaultVariants: {
		size: "lg",
		tone: "default",
	},
});

type HeadingProps<T extends HeadingTag = "h2"> = VariantProps<
	typeof headingVariants
> & {
	as?: T;
	className?: string;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "className">;

const Heading = <T extends HeadingTag = "h2">({
	as,
	size,
	tone,
	className,
	...props
}: HeadingProps<T>) => {
	const Comp = as ?? "h2";

	return (
		<Comp
			data-slot="heading"
			data-size={size ?? "lg"}
			data-tone={tone ?? "default"}
			className={clsx(headingVariants({ size, tone }), className)}
			{...props}
		/>
	);
};

export default Heading;
export { headingVariants };
export type { HeadingProps, HeadingTag };
