'use client';

import { useState } from 'react';
import Image from 'next/image';
import { projectType } from '../../types/projectType';

function screenshotUrl(url: string) {
	return `https://api.microlink.io/?url=${encodeURIComponent(url)}&screenshot=true&meta=false&embed=screenshot.url`;
}

// Live screenshot first, then the local image, then a plain panel with the project's name.
const ProjectShot = ({
	project,
	sizes,
	priority = false,
}: {
	project: projectType;
	sizes: string;
	priority?: boolean;
}) => {
	const sources = [
		project.useDynamicScreenshot ? screenshotUrl(project.siteLink) : null,
		project.image ?? null,
	].filter(Boolean) as string[];
	const [index, setIndex] = useState(0);
	const src = sources[index];

	return (
		<div className='shot'>
			{src ? (
				<Image
					src={src}
					alt={`Screenshot of the ${project.name} website`}
					fill
					sizes={sizes}
					priority={priority}
					unoptimized={src.startsWith('https://api.microlink.io')}
					onError={() => setIndex((i) => i + 1)}
				/>
			) : (
				<span className='shot-fallback' aria-hidden='true'>
					{project.name}
				</span>
			)}
		</div>
	);
};

export default ProjectShot;
