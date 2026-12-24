import profileImage from "../../assets/Devstorm/cropped_circle_image.png"
function Topbar() {
    return (
        <div className="flex flex-col bg-[#084ba5] w-full rounded-lg p-5 text-white gap-2">
            <div className="flex min-w-0 flex-1 items-center gap-2 p-2 md:gap-4 md:p-4">
                <div className="size-12 shrink-0 rounded-full bg-white sm:size-14 lg:size-18">
                    <img src={profileImage} alt="Kaushik Musale" className="h-full w-full rounded-full border border-white object-cover" />
                </div>
                <h1 className="whitespace-nowrap text-lg font-bold text-white sm:text-2xl lg:text-4xl">
                    Dashboard
                </h1>
            </div>
        </div>
    );
}

export default Topbar;