import { projectType } from '../types/projectType';

export const projects: projectType[] = [
	{
		name: 'Etegram.AI',
		kind: 'Conversational banking on iOS, Android and the web',
		summary:
			'A bank you talk to. Say “send ₦5,000 to Mum” or “how much did I spend this month?” and the app does it.',
		detail:
			'Voice and chat cover transfers, bill payments, airtime and data. The app checks the recipient’s name and bank, and nothing moves until the user confirms with a PIN or biometrics. I worked across the React Native mobile app, the web app and the marketing site.',
		built: ['React Native', 'Expo', 'Next.js', 'TypeScript'],
		siteLink: 'https://www.etegram.com/',
		extraLinks: [
			{ label: 'Web app', href: 'https://app.etegram.com' },
			{ label: 'App Store', href: 'https://apps.apple.com/us/app/etegram-ai/id6808323828' },
			{
				label: 'Google Play',
				href: 'https://play.google.com/store/apps/details?id=com.etegram.etegramai',
			},
		],
		useDynamicScreenshot: true,
	},
	{
		name: 'Thrivin',
		kind: 'AI career pathing and upskilling',
		summary:
			'An AI skills assessment that shows people where they are, where they could go and what to learn next.',
		detail:
			'As lead frontend developer I built the skills gap dashboards and personalised learning paths, and wired in the AI assessment and career pathing APIs with the backend team.',
		built: ['Next.js', 'TypeScript', 'Tailwind CSS'],
		siteLink: 'https://lets.getthrivin.com',
		useDynamicScreenshot: true,
	},
	{
		name: 'AlliedPass',
		kind: 'Fraud prevention API',
		summary:
			'A single API call that scores how trustworthy a new sign-up is, from 0 to 100, in under 80ms.',
		detail:
			'It checks seven signals at once: email, IP risk, location, phone, device, sign-up velocity and mismatches between them.',
		built: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js'],
		siteLink: 'https://alliedpass.com',
		useDynamicScreenshot: true,
	},
	{
		name: 'InstantOTP',
		kind: 'Verification utility',
		summary:
			'Rent a virtual number from one of 100+ countries and receive an SMS code without a SIM.',
		detail:
			'Top up, choose a country and a service, then watch the code arrive. Most of the work was making that flow quick on a phone.',
		built: ['Next.js', 'Zustand', 'Tailwind CSS', 'shadcn/ui'],
		siteLink: 'https://www.instantotp.com/',
		image: '/projects/instantotp.jpg',
		useDynamicScreenshot: true,
	},
	{
		name: 'GramVoice',
		kind: 'Virtual phone numbers',
		summary:
			'Buy local, toll-free and mobile numbers in 314+ regions and share them across a team.',
		detail: 'Calls, SMS workflows and number assignment all live in one web dashboard.',
		built: ['Next.js', 'TypeScript', 'Tailwind CSS'],
		siteLink: 'https://gramvoice.com',
		useDynamicScreenshot: true,
	},
];

export const experience = [
	{
		company: 'Thrivin',
		role: 'Lead Frontend Developer',
		dates: 'May 2025 – Feb 2026',
		points: [
			'Led frontend delivery of an AI career pathing and workforce upskilling platform, on the web and on mobile screens.',
			'Integrated the AI skills assessment and career pathing APIs with the backend engineers, making data delivery more reliable end to end.',
			'Shipped the skills gap dashboards and personalised upskilling paths, and kept a shared component library behind them.',
		],
	},
	{
		company: 'Etegram Group',
		role: 'Frontend Engineer',
		dates: 'Jan 2024 – Feb 2025',
		points: [
			'Built and integrated a payment gateway with the backend team that accepts and processes transactions end to end.',
			'Built the admin dashboard support staff use to log reports, update transaction status and review complaints.',
			'Shipped and maintained web apps across e-commerce and fintech.',
		],
	},
	{
		company: 'Softweb Digital',
		role: 'Frontend Engineer',
		dates: 'Jun – Dec 2023',
		points: [
			'Built a reusable React starter for admin dashboards that sped up delivery on e-commerce and crypto client projects by more than 200%.',
			'Integrated APIs and reworked flows across several client platforms, lifting engagement by 5% and client satisfaction scores by 15%.',
		],
	},
];

export const toolkit = [
	{ group: 'Languages', items: 'TypeScript, JavaScript' },
	{ group: 'Web', items: 'React, Next.js, Node.js' },
	{ group: 'Mobile', items: 'React Native, Expo, NativeWind, Zustand' },
	{ group: 'Data', items: 'PostgreSQL, Prisma, REST APIs, payment gateways' },
	{ group: 'UI', items: 'Tailwind CSS, CSS, shared component libraries' },
	{ group: 'Practice', items: 'Git, agile delivery, application security' },
];
