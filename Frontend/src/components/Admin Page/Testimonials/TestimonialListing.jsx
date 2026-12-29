import Image from "../../../assets/Others/mypic.png";
function TestimonialListing() {
    const testimonials = [
        { title: "Kaushik Musale", organization: "DevStorm", image: Image, designation: "CEO", status: "Pending", message: "This is sample testimonial message from admin"},
        { title: "Kaushik Musale", organization: "DevStorm", image: Image, designation: "CEO", status: "Rejected", message: "This is sample testimonial message from admin"},
        { title: "Kaushik Musale", organization: "DevStorm", image: Image, designation: "CEO", status: "Approved", message: "This is sample testimonial message from admin"},
    ];
    return (
        <div className="flex flex-col gap-3 p-3 bg-white text-[#084ba5] rounded-lg">
            <h1 className="text-3xl font-bold">Testimonial Listing</h1>
            <div className="grid grid-cols-2 rounded-lg gap-3">
                {
                    testimonials.map((testimonial, index) => (
                        <div key={index} className="flex flex-col bg-[#084ba5] text-white p-3 gap-3 rounded-lg">
                            <div className="flex gap-3 justify-start">
                                <div className="flex size-15 rounded-full w-[12%]">
                                    <img src={testimonial.image} className="rounded-full"/>
                                </div>
                                <div className="flex flex-col w-[60%]">
                                    <div className="text-xl">
                                        <h1>{testimonial.title}</h1>
                                    </div>
                                    <div className="flex text-lg gap-1 w-[28%]">
                                        <p>{testimonial.organization}</p>.
                                        <p>{testimonial.designation}</p>
                                    </div>
                                </div>
                                <div>
                                    <div className={`px-2 py-1 w-fit rounded-3xl text-sm ${testimonial.status === "Approved" ? "text-[#1C4629] bg-[#A1F7A7]" : testimonial.status === "Rejected" ? "text-[#8B0000] bg-[#FF7F7F]" : testimonial.status === "Pending" ? "text-[#FFCC00] bg-[#FFFFC5]" : "text-[#000000] bg-[#FFFFFF]"}`}>
                                        {testimonial.status.toUpperCase()}
                                    </div>
                                </div>
                            </div>
                            <div>
                                <p>
                                    "{testimonial.message}"
                                </p>
                            </div>
                            <div className="flex justify-end">
                                {testimonial.status === "Approved" ? "Delete" : testimonial.status === "Rejected" ? "" : testimonial.status === "Pending" ? "Approve & Reject" : ""}
                            </div>
                        </div>
                    ))
                }
            </div>
        </div>
    );
}

export default TestimonialListing;