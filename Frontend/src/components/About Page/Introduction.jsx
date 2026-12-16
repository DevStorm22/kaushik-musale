import KaushikPic from "../../assets/Others/mypic.png"
function Introduction() {
    return (
        <div className="flex flex-col bg-[#084ba5] w-full rounded-lg p-5 text-white gap-2">
            <h1 className="text-2xl font-bold">1. Who I am</h1>
            <div className="flex">
                <div className="flex flex-col w-1/3 md:w-1/10">
                    <img src={KaushikPic} alt="Kaushik Musale Profile Picture" className="h-40 md:h-45 md:w-35 rounded-lg" />
                </div>
                <div className="flex flex-col justify-center w-2/3 md:w-9/10 pl-5 md:pl-10 gap-2">
                    <h2 className="font-bold text-2xl md:text-4xl">A little introduction</h2>
                    <p className="text-md md:text-xl">A short personal introduction covering your educational background, interests, experience, leadership, and passion for technology.</p>
                </div>
            </div>
        </div>
    );
}

export default Introduction;