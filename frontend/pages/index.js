import Head from 'next/head';
import HeroBanner from '../components/HeroBanner';
import LatestNews from '../components/LatestNews';
import LiveMatchWidget from '../components/LiveMatchWidget';
import UpcomingFixtures from '../components/UpcomingFixtures';
import PointsTable from '../components/PointsTable';
import Sponsors from '../components/Sponsors';
import PhotoHighlights from '../components/PhotoHighlights';
import Countdown from '../components/Countdown';

export default function Home() {
  return (
    <>
      <Head>
        <title>GNPL – Gold Coast Nepalese Premier League</title>
        <meta name="description" content="Official website of GNPL – Gold Coast Nepalese Premier League. Live scores, news, teams, fixtures, and more." />
      </Head>
      <main className="bg-gradient-to-br from-yellow-700 via-red-900 to-black min-h-screen text-white">
        <HeroBanner />
        <Countdown />
        <LiveMatchWidget />
        <UpcomingFixtures />
        <PointsTable />
        <LatestNews />
        <Sponsors />
        <PhotoHighlights />
      </main>
    </>
  );
}
