import Hero3D from '@/components/Hero3D';
import FeaturedProjects from '@/components/FeaturedProjects';
import ProcessOverview from '@/components/ProcessOverview';
import AboutPreview from '@/components/AboutPreview';
import Testimonials from '@/components/Testimonials';
import CTASection from '@/components/CTASection';

const Home = () => {
  return (
    <main className="page-transition" data-testid="home-page">
      <Hero3D />
      <FeaturedProjects />
      <ProcessOverview />
      <AboutPreview />
      <Testimonials />
      <CTASection />
    </main>
  );
};

export default Home;
