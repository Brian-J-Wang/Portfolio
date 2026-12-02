import { cva, type VariantProps } from "class-variance-authority";
import clsx from "clsx";
import type { ComponentPropsWithoutRef, ElementType } from "react";
import styles from "./styles.module.css";

const textVariants = cva(styles.text, {
	variants: {
		variant: {
			heading: styles["text--heading"],
			subheading: styles["text--subheading"],
			body: styles["text--body"],
			bodySm: styles["text--bodySm"],
			eyebrow: styles["text--eyebrow"],
			caption: styles["text--caption"],
		},
		tone: {
			default: styles["text--default"],
			soft: styles["text--soft"],
			muted: styles["text--muted"],
		},
	},
	defaultVariants: {
		variant: "body",
		tone: "default",
	},
});

type TextProps<T extends ElementType = "p"> = VariantProps<
	typeof textVariants
> & {
	as?: T;
	className?: string;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "className">;

function Text<T extends ElementType = "p">({
	as,
	variant,
	tone,
	className,
	...props
}: TextProps<T>) {
	const Comp = as ?? "p";

	return (
		<Comp
			data-slot="text"
			data-variant={variant ?? "body"}
			data-tone={tone ?? "default"}
			className={clsx(textVariants({ variant, tone }), className)}
			{...props}
		/>
	);
}

export default Text;
export { textVariants };
export type { TextProps };
