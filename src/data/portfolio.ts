export type ProjectCategory =
	| "all"
	| "fullstack"
	| "backend"
	| "frontend"
	| "mobile";

export interface Project {
	id: string;
	title: string;
	tagline: string;
	category: Exclude<ProjectCategory, "all">;
	year: string;
	role: string;
	stack: string[];
	metrics: string;
	summary: string;
	architecture: string[];
	outcomes: string[];
	repoUrl?: string;
	liveUrl?: string;
}

export interface ExperienceItem {
	id: string;
	period: string;
	role: string;
	company: string;
	companyProfile?: string | null;
	location: string;
	summary: string;
	highlights: string[];
	stack: string[];
}

export interface StackGroup {
	category: string;
	description: string;
	items: string[];
}

export const PORTFOLIO_COPY = {
	contact: {
		directChannelsDescription:
			"Open to software engineering opportunities, project discussions, and collaboration with teams where I can contribute and keep learning.",
		formDescription:
			"Tell me about a project, opportunity, or collaboration.",
		namePlaceholder: "Jane Doe",
		emailPlaceholder: "janedoe@gmail.com",
		messagePlaceholder: "Tell me about what you are building...",
	},
} as const;

export const PROFILE = {
	handle: "rflihmmm",
	name: "Rafli Hamdani",
	// role: "Full-Stack Software Engineer",
	location: "Makassar, ID · UTC+8",
	status: "Available for select projects",
	email: "raflihamdani75@protonmail.com",
	headline: "Full-Stack Software Engineer",
	bio: "Building pragmatic web systems, reliable APIs, and minimalist tooling. Focused on performance, clean architecture, and zero-bloat interfaces.",
	links: {
		github: "https://github.com/rflihmmm",
		linkedin: "https://linkedin.com/in/rafli-hamdani",
		instagram: "https://instagram.com/rflihmmm",
	},
	stats: [
		{ label: "Production Exp", value: "1+ yrs" },
		{ label: "Core Stack", value: "TS · Go · Postgres" },
		{ label: "Focus", value: "Systems & Product UI" },
	],
};

export const EXPERIENCES: ExperienceItem[] = [
	{
		id: "exp-1",
		period: "Jan 2026 — PRESENT",
		role: "Junior Full-Stack Engineer",
		company: "Pallaka Techno",
		companyProfile: "https://pallakatechno.co.id",
		location: "Makassar, ID",
		summary:
			"Build and improve software systems across new product development, legacy modernization, and shared platform design.",
		highlights: [
			"Develop new applications from initial requirements through implementation and delivery.",
			"Maintain and rewrite legacy applications to improve their structure, reliability, and long-term maintainability.",
			"Design databases and APIs that support application development and integration across teams.",
		],
		stack: ["TypeScript", "React", "Laravel", "PostgreSQL", "Docker"],
	},
];

export const PROJECTS: Project[] = [
	{
		id: "sakura",
		title: "Sakura",
		tagline: "Personal finance app for Android and iOS",
		category: "mobile",
		year: "2026",
		role: "Creator & Engineer",
		stack: [
			"Kotlin Multiplatform",
			"Compose Multiplatform",
			"SQLDelight",
			"SQLite",
		],
		metrics: "Android & iOS · GPLv3",
		summary:
			"A personal finance workspace for recording transactions, managing pockets, setting monthly budgets, and reviewing spending habits.",
		architecture: [
			"Kotlin Multiplatform shared module for Compose UI, domain repositories, SQLDelight schemas, localization, and theming.",
			"SQLDelight with SQLite for local transaction, pocket, budget, and analytics data.",
			"Platform-specific implementations for reminders, JSON backup and restore, GitHub Release updates, and Android APK installation.",
		],
		outcomes: [
			"Home dashboard with pocket balance privacy, monthly budget status, quick transaction entry, and recent activity.",
			"Activity calendar, transaction search, multi-criteria filtering, multi-currency analytics, and customizable analysis start dates.",
		],
		repoUrl: "https://github.com/rflihmmm/sakura",
	},
];

export const STACK_GROUPS: StackGroup[] = [
	{
		category: "Frontend & UI",
		description: "Accessible, fast interfaces with strict type safety.",
		items: [
			"TypeScript",
			"React",
			"Next.js",
			"Tailwind CSS",
			"Shadcn UI",
			"Vite",
		],
	},
	{
		category: "Backend & APIs",
		description: "Resilient services, RPC contracts, and worker pipelines.",
		items: ["Go", "Node.js", "Bun", "REST / OpenAPI", "WebSockets"],
	},
	{
		category: "Data & Infra",
		description: "Storage engines, caching, and predictable deployments.",
		items: [
			"PostgreSQL",
			"Redis",
			"SQLite",
			"Docker",
			"Linux",
			"GitHub Actions",
		],
	},
];
