import { RESUME_URL } from './Header';

const Intro = () => (
	<section className='intro wrap' aria-labelledby='intro-title'>
		<h1 id='intro-title' className='intro-title reveal'>
			I build the{' '}
			<span className='inspect' data-tag='span.screens'>
				screens
			</span>{' '}
			people use to move money, talk to their bank and plan their next career move.
		</h1>
		<div className='intro-body reveal reveal-late'>
			<p>
				I’m Jesse Ogbonna, a full-stack and mobile developer. For more than four
				years I’ve shipped production web and cross-platform apps in fintech,
				e-commerce and AI, with React, Next.js and TypeScript on the web, React
				Native and Expo on phones, and PostgreSQL and Prisma underneath. Most of
				it sits where someone hands over money or personal details, so it has to
				be fast, clear and hard to get wrong.
			</p>
			<p className='intro-status'>
				Open to full-stack and mobile roles, and freelance projects.
			</p>
			<div className='intro-actions'>
				<a className='button' href='mailto:jessesamuel84@gmail.com'>
					Email me
				</a>
				<a
					className='text-link'
					href={RESUME_URL}
					target='_blank'
					rel='noopener noreferrer'
				>
					Read my résumé
				</a>
			</div>
		</div>
	</section>
);

export default Intro;
