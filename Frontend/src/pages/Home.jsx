import Hero from "../components/Home Page/Hero.jsx";
import Testimonials from "../components/Home Page/Testimonials.jsx";
import WorkGallery from '../components/Home Page/WorkGallery.jsx';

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
