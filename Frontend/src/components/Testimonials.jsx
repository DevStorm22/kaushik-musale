import TestimonialImage from "../assets/man.png";
import rightArrow from "../assets/right-arrow.png";
import leftArrow from "../assets/left-arrow.png";

const clickLeft = () => {
  var container = document.getElementById("scroll-container");
  container.scrollLeft -= 400;
};
const clickRight = () => {
  var container = document.getElementById("scroll-container");
  container.scrollLeft += 400;
};
function Testimonials() {
  return (
    <div className="flex w-full min-w-0 bg-[#084ba5] rounded-xl p-5 gap-5 justify-center items-center">
      <div className="flex justify-center items-center" onClick={clickLeft}>
        <img src={leftArrow} alt="Left arrow" className="size-10" />
      </div>
      <div id="scroll-container" className="flex flex-nowrap justify-start items-center gap-5 w-full overflow-x-auto p-5 overflow-y-hidden scroll-smooth scrollbar-width-none scrollbar-hide">
        {Array.from({ length: 13 }).map((_, index) => (
          <Testimonial key={index} />
        ))}
      </div>
      <div className="flex justify-center items-center" onClick={clickRight}>
        <img src={rightArrow} alt="Right arrow" className="size-10" />
      </div>
    </div>
  );
}

function Testimonial() {
  return (
    <div className="flex flex-col justify-center items-center shrink-0 w-[400px] h-80 p-4 rounded-xl bg-white text-[#084ba5]">
      <div className="flex justify-center items-center">
        <img
          src={TestimonialImage}
          alt="Testimonial profile"
          className="size-20 rounded-full border-2 border-white"
        />
      </div>

      <div className="text-center mt-4">
        <p className="text-lg font-bold">John Doe</p>
        <p>CEO, Company</p>
      </div>

      <div className="mt-4 text-center max-w-lg">
        <p>
          "Kaushik is an exceptional developer. His skills and dedication are
          unmatched. I highly recommend him for any project."
        </p>
      </div>
    </div>
  );
}

export default Testimonials;
