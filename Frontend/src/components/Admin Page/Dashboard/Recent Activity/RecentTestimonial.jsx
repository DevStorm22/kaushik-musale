import Testimonial from "../../../../assets/Admin/speech-bubble-white.png";
function RecentTestimonial() {
    return (
        <div className="flex flex-col w-full p-3 rounded-lg gap-5 bg-[#084ba5] text-white">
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