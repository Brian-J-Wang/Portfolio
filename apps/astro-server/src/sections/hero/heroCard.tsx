import clsx from "clsx";
import IconLink from "@/components/IconLink/IconLink";
import { Card, CardInset } from "@/components/ui/card";
import styles from "./hero.module.css";
import SectionTitle from "@/components/section/sectionTitle";

export default function HeroCard() {
	return (
		<Card
			className={clsx(
				"h-full w-full flex-row! gap-0! p-0!",
				styles.container,
			)}>
			<div className="ml-(--page-margins) flex h-full flex-1 flex-col justify-center gap-4">
				<SectionTitle className="text-left">Hello!</SectionTitle>
				<p className={styles.message}>
					I build full-stack web applications using Astro, TypeScript,
					and React.
				</p>
				<p className={styles.message}>
					When I'm not building projects, you can find me hiking in
					New England. I'm currently trying to complete the Terrifying
					25.
				</p>
			</div>
			<img
				src="profile.png"
				alt="Casual image of me waving"
				className={clsx("h-full flex-1", styles.profileImage)}
			/>
			<CardInset anchor="bottomRight" className="flex flex-col gap-2 p-2">
				<IconLink
					href="https://www.linkedin.com/in/brian-j-wang/"
					type="linkedin"
				/>
				<IconLink
					href="https://github.com/Brian-J-Wang"
					type="github"
				/>
			</CardInset>
		</Card>
	);
}
