import { experience, toolkit } from '../../utils/data';

const Experience = () => (
	<section id='experience' className='experience' aria-labelledby='experience-title'>
		<div className='wrap'>
			<h2 id='experience-title' className='section-title'>
				Where I’ve worked
			</h2>

			<ol className='ledger'>
				{experience.map((job) => (
					<li key={job.company} className='ledger-row'>
						<p className='ledger-dates'>{job.dates}</p>
						<div>
							<h3 className='ledger-company'>{job.company}</h3>
							<p className='ledger-role'>{job.role}</p>
						</div>
						<ul className='ledger-points'>
							{job.points.map((point) => (
								<li key={point}>{point}</li>
							))}
						</ul>
					</li>
				))}
			</ol>

			<div className='toolkit'>
				<h2 className='toolkit-title'>What I work with</h2>
				<dl>
					{toolkit.map((row) => (
						<div key={row.group} className='toolkit-row'>
							<dt>{row.group}</dt>
							<dd>{row.items}</dd>
						</div>
					))}
				</dl>
				<p className='education'>
					B.Eng in Information and Communication Engineering, Covenant University,
					2020.
				</p>
			</div>
		</div>
	</section>
);

export default Experience;
