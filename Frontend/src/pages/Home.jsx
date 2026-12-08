import Hero from "../components/Hero";
import Testimonials from "../components/Testimonials";

function Home() {
  return (
    <div className="flex flex-col justify-center items-center">
      <Hero />
      <Testimonials />
    </div>
  );
}

export default Home;
