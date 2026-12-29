import { useState } from "react";

function TestimonialsFilters() {
    const [testimonialType, setTestimonialType] = useState("All");
    return (
        <div className="flex flex-col p-3 justify-between gap-3 bg-white text-[#084ba5] rounded-lg">
            <h1 className="text-3xl font-bold">Testimonials Filters</h1>
            <div>
                <ul className="flex flex-wrap justify-center inline-flex gap-2 text-sm md:text-xl md:mt-2">
                    <li>
                        <button onClick={() => setTestimonialType("All")} className={`${testimonialType === "All" ? "bg-[#084ba5] text-white" : ""} rounded-3xl cursor-pointer px-3 py-1 border-2 hover:border-white hover:bg-[#084ba5] hover:text-white`}>All</button>
                    </li>
                    <li>
                        <button onClick={() => setTestimonialType("Approved")} className={`${testimonialType === "Approved" ? "bg-[#084ba5] text-white" : ""} rounded-3xl cursor-pointer px-3 py-1 border-2 hover:border-white hover:bg-[#084ba5] hover:text-white`}>Approved</button>
                    </li>
                    <li>
                        <button onClick={() => setTestimonialType("Pending")} className={`${testimonialType === "Pending" ? "bg-[#084ba5] text-white" : ""} rounded-3xl cursor-pointer px-3 py-1 border-2 hover:border-white hover:bg-[#084ba5] hover:text-white`}>Computer Pending</button>
                    </li>
                    <li>
                        <button onClick={() => setTestimonialType("Rejected")} className={`${testimonialType === "Rejected" ? "bg-[#084ba5] text-white" : ""} rounded-3xl cursor-pointer px-3 py-1 border-2 hover:border-white hover:bg-[#084ba5] hover:text-white`}>Rejected Security</button>
                    </li>
                </ul>
            </div>
        </div>
    );
}

export default TestimonialsFilters;