import Link from 'next/link';
export const RESUME_URL =
	'https://drive.google.com/file/d/1lWRCUrXcypSLrQTZZH_Xmg9VdVvT8iw7/view?usp=sharing';

const Header = () => (
	<header className='site-header wrap'>
		<Link href='/' className='wordmark'>
			Jesse Ogbonna
		</Link>
		<nav aria-label='Sections'>
			<ul>
				<li>
					<a href='#work'>Work</a>
				</li>
				<li>
					<a href='#experience'>Experience</a>
				</li>
				<li>
					<a href='#contact'>Contact</a>
				</li>
				<li>
					<a href={RESUME_URL} target='_blank' rel='noopener noreferrer'>
						Résumé
					</a>
				</li>
			</ul>
		</nav>
	</header>
);

export default Header;
