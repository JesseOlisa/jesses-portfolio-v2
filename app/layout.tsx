import './globals.css';
import type { Metadata, Viewport } from 'next';
import { Newsreader, Atkinson_Hyperlegible_Next } from 'next/font/google';
import { Analytics } from '@vercel/analytics/react';
import Script from 'next/script';

// Newsreader: an editorial serif with optical sizes, so the big statements read like a printed page.
// Atkinson Hyperlegible Next: built for legibility, which suits dense dates, metrics and project notes.
const display = Newsreader({
	subsets: ['latin'],
	weight: ['400', '500'],
	style: ['normal', 'italic'],
	display: 'swap',
	variable: '--font-display',
	preload: true,
});

const body = Atkinson_Hyperlegible_Next({
	subsets: ['latin'],
	weight: ['400', '600'],
	display: 'swap',
	variable: '--font-body',
	fallback: ['system-ui', 'sans-serif'],
	adjustFontFallback: false,
});

export const metadata: Metadata = {
	metadataBase: new URL('https://jesseolisa.vercel.app'),
	title: 'Jesse Ogbonna, full-stack and mobile developer',
	description:
		'Jesse Ogbonna (Jesse Olisa) builds web and mobile apps for fintech, e-commerce and AI products with React, Next.js, React Native and Expo.',
	openGraph: {
		title: 'Jesse Ogbonna, full-stack and mobile developer',
		description:
			'Web and mobile apps for fintech, e-commerce and AI products.',
		url: 'https://jesseolisa.vercel.app',
		type: 'website',
	},
	verification: {
		google: 'zSQw_SrYKkUNHr6G84F4JoqUa81ZtmyaFy_44uBOJG8',
	},
};

export const viewport: Viewport = {
	themeColor: '#0E141B',
};

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html lang='en' className={`${display.variable} ${body.variable}`} style={{ colorScheme: 'dark' }}>
			<Script
				async
				src='https://www.googletagmanager.com/gtag/js?id=G-W0FZ1YZX0J'
				strategy='afterInteractive'
			/>
			<Script id='google-analytics' strategy='afterInteractive'>{`
				window.dataLayer = window.dataLayer || [];
				function gtag(){dataLayer.push(arguments);}
				gtag('js', new Date());
				gtag('config', 'G-W0FZ1YZX0J');
			`}</Script>
			<body>
				<a className='skip' href='#main'>
					Skip to content
				</a>
				{children}
				<Analytics />
			</body>
		</html>
	);
}
