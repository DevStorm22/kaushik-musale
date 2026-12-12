import Hero from "../components/Hero";
import Testimonials from "../components/Testimonials";
import WorkGallery from './../components/WorkGallery';

function Home() {
  return (
    <div className="flex flex-col gap-2 justify-center items-center">
      <Hero />
      <Testimonials />
      <WorkGallery />
    </div>
  );
}

export default Home;
