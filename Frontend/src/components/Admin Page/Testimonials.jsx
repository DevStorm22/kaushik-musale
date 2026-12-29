import TestimonialsFilters from "./Testimonials/TestimonialFilters";
import TestimonialHeader from "./Testimonials/TestimonialsHeader";
import TestimonialStatistics from "./Testimonials/TestimonialStatistics";

function Testimonials() {
    return (
        <div className="w-full flex flex-col items-stretch justify-start p-2 gap-3">
            <TestimonialHeader />
            <TestimonialStatistics />
            <TestimonialsFilters />
        </div>
    );
}
export default Testimonials;