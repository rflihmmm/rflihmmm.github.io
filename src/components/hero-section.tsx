import { useState } from "react";
import {
	ArrowUpRightIcon,
	CheckIcon,
	CopyIcon,
	MapPinIcon,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { PROFILE } from "@/data/portfolio";
import {
	GithubIcon,
	InstagramIcon,
	LinkedinIcon,
} from "@/components/icons/social-icons";

export function HeroSection() {
	const [copied, setCopied] = useState(false);

	const handleCopyEmail = async () => {
		try {
			await navigator.clipboard.writeText(PROFILE.email);
			setCopied(true);
			window.setTimeout(() => setCopied(false), 2000);
		} catch {
			window.location.href = `mailto:${PROFILE.email}`;
		}
	};

	return (
		<section
			id="top"
			className="flex flex-col gap-8 pt-10 pb-12 sm:pt-16 sm:pb-16"
		>
			<div className="flex flex-wrap items-center justify-between gap-3">
				<Badge variant="outline" className="gap-2 px-2.5 py-1">
					<span className="size-1.5 bg-foreground" aria-hidden="true" />
					<span className="uppercase tracking-wider">{PROFILE.status}</span>
				</Badge>

				<div className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
					<MapPinIcon className="size-3.5" aria-hidden="true" />
					<span>{PROFILE.location}</span>
				</div>
			</div>

			<div className="flex flex-col gap-4">
				<h1 className="text-3xl leading-tight font-semibold tracking-tight sm:text-4xl">
					{PROFILE.name}
				</h1>
				<p className="max-w-2xl text-base leading-relaxed text-foreground sm:text-lg">
					{PROFILE.headline}
				</p>
				<p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
					{PROFILE.bio}
				</p>
			</div>

			<div className="flex flex-wrap items-center gap-2.5">
				<Button variant="outline" onClick={handleCopyEmail}>
					{copied ? (
						<CheckIcon data-icon="inline-start" aria-hidden="true" />
					) : (
						<CopyIcon data-icon="inline-start" aria-hidden="true" />
					)}
					<span>{copied ? "Email copied" : PROFILE.email}</span>
				</Button>

				<Button
					variant="ghost"
					size="sm"
					render={
						<a href={PROFILE.links.github} target="_blank" rel="noreferrer" />
					}
				>
					<GithubIcon className="size-4" />
					<span>GitHub</span>
					<ArrowUpRightIcon data-icon="inline-end" aria-hidden="true" />
				</Button>

				<Button
					variant="ghost"
					size="sm"
					render={
						<a href={PROFILE.links.linkedin} target="_blank" rel="noreferrer" />
					}
				>
					<LinkedinIcon className="size-4" />
					<span>LinkedIn</span>
					<ArrowUpRightIcon data-icon="inline-end" aria-hidden="true" />
				</Button>

				<Button
					variant="ghost"
					size="sm"
					render={
						<a
							href={PROFILE.links.instagram}
							target="_blank"
							rel="noreferrer"
						/>
					}
				>
					<InstagramIcon className="size-4" />
					<span>Instagram</span>
					<ArrowUpRightIcon data-icon="inline-end" aria-hidden="true" />
				</Button>
			</div>

			<Separator />

			<dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
				{PROFILE.stats.map((stat) => (
					<div key={stat.label} className="flex flex-col gap-1 border p-3.5">
						<dt className="text-xs text-muted-foreground uppercase tracking-wider">
							{stat.label}
						</dt>
						<dd className="text-sm font-medium">{stat.value}</dd>
					</div>
				))}
			</dl>
		</section>
	);
}
