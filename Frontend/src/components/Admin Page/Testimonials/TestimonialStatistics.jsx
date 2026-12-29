import ApprovedTestimonials from "./Testimonial Statistics/ApprovedTestimonials";
import TotalTestimonials from "./Testimonial Statistics/TotalTestimonials";
import PendingApprovals from './Testimonial Statistics/PendingApprovals';
import RejectedTestimonials from './Testimonial Statistics/RejectedTestimonials';

function TestimonialStatistics() {
    return (
        <div className="flex flex-col bg-white gap-3 p-3 rounded-lg text-[#084ba5]">
            <h1 className="text-3xl font-bold">Testimonials Statics</h1>
            <div className="grid grid-cols-2 gap-3">
                <TotalTestimonials />
                <ApprovedTestimonials />
                <PendingApprovals />
                <RejectedTestimonials />
            </div>
        </div>
    );
}

export default TestimonialStatistics;