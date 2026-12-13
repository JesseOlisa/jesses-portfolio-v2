import Header from '@/app/components/Header';
import Intro from '@/app/components/Intro';
import Work from '@/app/components/Work';
import Experience from '@/app/components/Experience';
import Footer from '@/app/components/Footer';

export default function Home() {
	return (
		<>
			<Header />
			<main id='main'>
				<Intro />
				<Work />
				<Experience />
			</main>
			<Footer />
		</>
	);
}
