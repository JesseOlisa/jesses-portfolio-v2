import Link from 'next/link';
import Header from '@/app/components/Header';

export default function NotFound() {
	return (
		<>
			<Header />
			<main id='main' className='not-found wrap'>

				<h1>
					<span className='inspect' data-tag='404'>
						Nothing
					</span>{' '}
					renders at this address.
				</h1>
				<p>The page may have moved, or the link has a typo in it.</p>
				<p>
					<Link className='text-link' href='/'>
						Go to the home page
					</Link>
				</p>
			</main>
		</>
	);
}
