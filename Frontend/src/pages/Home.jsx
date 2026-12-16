import Hero from "../../components/Hero.jsx";
import Testimonials from "../../components/Testimonials.jsx";
import WorkGallery from '../../components/WorkGallery.jsx';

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
