import { cva, type VariantProps } from "class-variance-authority";
import clsx from "clsx";
import type { ComponentPropsWithoutRef, ElementType } from "react";
import styles from "./styles.module.css";

const textVariants = cva(styles.text, {
	variants: {
		variant: {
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
		bold: {
			true: styles["text--bold"],
		},
	},
	defaultVariants: {
		variant: "body",
		tone: "default",
		bold: false,
	},
});

type TextProps<T extends ElementType = "p"> = VariantProps<
	typeof textVariants
> & {
	as?: T;
	className?: string;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "className">;

const Text = <T extends ElementType = "p">({
	as,
	variant,
	tone,
	bold,
	className,
	...props
}: TextProps<T>) => {
	const Comp = as ?? "p";

	return (
		<Comp
			data-slot="text"
			data-variant={variant ?? "body"}
			data-tone={tone ?? "default"}
			className={clsx(textVariants({ variant, tone, bold }), className)}
			{...props}
		/>
	);
};

export default Text;
export { textVariants };
export type { TextProps };
