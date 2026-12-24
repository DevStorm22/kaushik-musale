import testimonialImage from "../../assets/Testimonial/man.png";
import rightArrow from "../../assets/Testimonial/right-arrow.png";
import leftArrow from "../../assets/Testimonial/left-arrow.png";
import { useNavigate } from "react-router";
import { useEffect } from "react";
import getTestimonials from "../../services/TestimonialService";
import { useState } from "react";

const clickLeft = () => {
  var container = document.getElementById("scroll-container");
  container.scrollLeft -= 280;
};
const clickRight = () => {
  var container = document.getElementById("scroll-container");
  container.scrollLeft += 280;
};


function Testimonials() {
  const navigate = useNavigate();
  const [testimonials, setTestimonials] = useState([]);
  const [errors, setErrors] = useState("");
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const data = await getTestimonials();
        setTestimonials(data.data);
      } catch (error) {
        setErrors(error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchTestimonials();
  }, []);
  
  if (loading) {
    return (
      <div>Loading...</div>
    );
  }
  
  if (errors) {
    return (
      <div>{errors}</div>
    )
  }
  return (
    <div className="flex flex-col w-full min-w-0 bg-[#084ba5] rounded-lg p-5 gap-2 text-center justify-center items-center relative">
      <h1 className="text-center text-white text-4xl md:text-6xl font-bold">Testimonials</h1>
      <div className="flex flex-row w-full md:gap-5 justify-center items-center">
        <div className="flex justify-center items-center" onClick={clickLeft}>
        <img src={leftArrow} alt="Left arrow" className="size-5 md:size-10" />
        </div>
        <div id="scroll-container" className="flex flex-nowrap justify-start items-center gap-2 md:gap-5 w-full overflow-x-auto p-2 md:p-5 overflow-y-hidden scroll-smooth scrollbar-hide">
          {
            testimonials.map((testimonial, index) => (
              <div key = {index} className="flex flex-col justify-center items-center shrink-0 w-[270px] md:w-[400px] md:h-80 p-4 rounded-xl bg-white text-[#084ba5]">
                <div className="flex justify-center items-center">
                  <img src={testimonial.photo} alt={testimonial.name} className="size-15 md:size-20 rounded-full border-2 border-white" />
                </div>

                <div className="text-center mt-4">
                  <p className="md:text-lg font-bold">{testimonial.name}</p>
                  <p>{testimonial.designation}, {testimonial.organization}</p>
                </div>

                <div className="mt-4 text-center max-w-lg">
                  <p>{testimonial.message}</p>
                </div>
              </div>
            ))
          }
          </div>
        <div className="flex justify-center items-center" onClick={clickRight}>
          <img src={rightArrow} alt="Right arrow" className="size-5 md:size-10" />
        </div>
      </div>
      <button className="bg-white text-[#084ba5] text-3xl rounded-lg p-4 cursor-pointer hover:bg-[#084ba5] hover:text-white border border-2 hover:border-white" onClick={() => navigate("/testimonials")}>Leave a Testimonial</button>
    </div>
  );
}

export default Testimonials;