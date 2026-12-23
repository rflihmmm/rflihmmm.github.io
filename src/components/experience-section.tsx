import { Badge } from "@/components/ui/badge";
import { ArrowUpRightIcon } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { EXPERIENCES } from "@/data/portfolio";

export function ExperienceSection() {
	return (
		<section id="experience" className="flex flex-col gap-6 py-12">
			<div className="flex items-baseline justify-between gap-4">
				<div className="flex flex-col gap-1">
					<span className="text-xs text-muted-foreground uppercase tracking-widest">
						01 / Career
					</span>
					<h2 className="text-xl font-semibold tracking-tight">Experience</h2>
				</div>
				<span className="text-xs text-muted-foreground">
					{EXPERIENCES.length} roles
				</span>
			</div>

			<Separator />

			<div className="flex flex-col gap-8">
				{EXPERIENCES.map((exp, index) => (
					<div key={exp.id} className="flex flex-col gap-6">
						<article className="grid grid-cols-1 gap-4 md:grid-cols-[180px_1fr]">
							<div className="flex flex-col gap-1">
								<span className="text-xs font-medium text-muted-foreground">
									{exp.period}
								</span>
								<span className="text-xs text-muted-foreground">
									{exp.location}
								</span>
							</div>

							<div className="flex flex-col gap-3">
								<div className="flex flex-col gap-1">
									<h3 className="text-base font-medium">
										{exp.role}{" "}
										<span className="text-muted-foreground">
											@{" "}
											{exp.companyProfile ? (
												<a
													href={exp.companyProfile}
													target="_blank"
													rel="noopener noreferrer"
													className="inline-flex items-center gap-1 text-muted-foreground underline hover:text-foreground hover:no-underline"
												>
													{exp.company}
													<ArrowUpRightIcon
														data-icon="inline-end"
														className="size-4"
														aria-hidden="true"
													/>
												</a>
											) : (
												<span>{exp.company}</span>
											)}
										</span>
									</h3>
									<p className="text-sm text-muted-foreground">{exp.summary}</p>
								</div>

								<ul className="flex flex-col gap-1.5 text-sm leading-relaxed text-foreground/90">
									{exp.highlights.map((item) => (
										<li key={item} className="flex gap-2">
											<span
												className="text-muted-foreground select-none"
												aria-hidden="true"
											>
												-
											</span>
											<span>{item}</span>
										</li>
									))}
								</ul>

								<div className="flex flex-wrap gap-1.5 pt-1">
									{exp.stack.map((tech) => (
										<Badge key={tech} variant="secondary">
											{tech}
										</Badge>
									))}
								</div>
							</div>
						</article>

						{index < EXPERIENCES.length - 1 && <Separator />}
					</div>
				))}
			</div>
		</section>
	);
}
