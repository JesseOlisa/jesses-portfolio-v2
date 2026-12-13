import { projects } from '../../utils/data';
import { projectType } from '../../types/projectType';
import ProjectShot from './ProjectShot';

function listTools(tools: string[]) {
	if (tools.length < 2) return tools.join('');
	return `${tools.slice(0, -1).join(', ')} and ${tools[tools.length - 1]}`;
}

const Project = ({
	project,
	lead = false,
}: {
	project: projectType;
	lead?: boolean;
}) => (
	<article className={lead ? 'project project-lead' : 'project'}>
		<a
			href={project.siteLink}
			target='_blank'
			rel='noopener noreferrer'
			className='project-shot-link'
			tabIndex={-1}
			aria-hidden='true'
		>
			<ProjectShot
				project={project}
				sizes={lead ? '(min-width: 960px) 58vw, 100vw' : '(min-width: 960px) 45vw, 100vw'}
				priority={lead}
			/>
		</a>
		<div className='project-text'>
			<h3 className='project-name'>
				<a href={project.siteLink} target='_blank' rel='noopener noreferrer'>
					{project.name}
				</a>
			</h3>
			<p className='project-kind'>{project.kind}</p>
			<p className='project-summary'>{project.summary}</p>
			<p>{project.detail}</p>
			<p className='project-built'>Built with {listTools(project.built)}.</p>
			{project.extraLinks && (
				<ul className='project-links'>
					{project.extraLinks.map((link) => (
						<li key={link.href}>
							<a href={link.href} target='_blank' rel='noopener noreferrer'>
								{link.label}
							</a>
						</li>
					))}
				</ul>
			)}
		</div>
	</article>
);

const Work = () => {
	const [lead, ...rest] = projects;

	return (
		<section id='work' className='work wrap' aria-labelledby='work-title'>
			<h2 id='work-title' className='section-title'>
				Recent work
			</h2>
			<Project project={lead} lead />
			<div className='project-list'>
				{rest.map((project) => (
					<Project key={project.name} project={project} />
				))}
			</div>
		</section>
	);
};

export default Work;
