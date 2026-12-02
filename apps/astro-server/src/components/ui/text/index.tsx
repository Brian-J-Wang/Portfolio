import clsx from "clsx";
import type { ComponentPropsWithoutRef, ElementType } from "react";
import styles from "./styles.module.css";

type TextVariant =
	"heading" | "subheading" | "body" | "bodySm" | "eyebrow" | "caption";

type TextTone = "default" | "soft" | "muted";

type TextProps<T extends ElementType = "p"> = {
	as?: T;
	variant?: TextVariant;
	tone?: TextTone;
	className?: string;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "className">;

function Text<T extends ElementType = "p">({
	as,
	variant = "body",
	tone = "default",
	className,
	...props
}: TextProps<T>) {
	const Comp = as ?? "p";

	return (
		<Comp
			data-slot="text"
			data-variant={variant}
			data-tone={tone}
			className={clsx(
				styles.text,
				styles[`text--${variant}`],
				styles[`text--${tone}`],
				className,
			)}
			{...props}
		/>
	);
}

export default Text;
export type { TextProps, TextTone, TextVariant };
