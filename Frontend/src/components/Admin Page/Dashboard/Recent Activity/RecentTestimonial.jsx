import Testimonial from "../../../../assets/Admin/speech-bubble.png";
function RecentTestimonial() {
    return (
        <div className="flex flex-col w-full bg-white p-3 rounded-lg gap-5 text-[#084ba5]">
            <h1 className="text-xl font-bold">Recent Testimonial</h1>
            <div className="flex flex-col">
                <img src={Testimonial} className="size-5" />
                <p className="text-xl">Awaiting admin approval</p>
            </div>
                <p className="text-lg">Testimonial list / Empty State</p>
        </div>
    );
}

export default RecentTestimonial;