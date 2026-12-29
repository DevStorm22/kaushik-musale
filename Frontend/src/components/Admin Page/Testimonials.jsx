import TestimonialsFilters from "./Testimonials/TestimonialFilters";
import TestimonialListing from "./Testimonials/TestimonialListing";
import TestimonialPagination from "./Testimonials/TestimonialPagination";
import TestimonialHeader from "./Testimonials/TestimonialsHeader";
import TestimonialStatistics from "./Testimonials/TestimonialStatistics";

function Testimonials() {
    return (
        <div className="w-full flex flex-col items-stretch justify-start p-2 gap-3">
            <TestimonialHeader />
            <TestimonialStatistics />
            <TestimonialsFilters />
            <TestimonialListing />
            <TestimonialPagination />
        </div>
    );
}
export default Testimonials;