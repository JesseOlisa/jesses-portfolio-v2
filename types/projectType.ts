export type projectType = {
	name: string;
	kind: string;
	summary: string;
	detail: string;
	built: string[];
	siteLink: string;
	codeLink?: string;
	extraLinks?: { label: string; href: string }[];
	image?: string;
	useDynamicScreenshot?: boolean;
};
