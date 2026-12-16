import KaushikPic from "../assets/Others/mypic.png"
function About() {
    return (
        <div className="flex flex-col gap-3">
            <div className="flex bg-[#084ba5] w-full rounded-lg p-5">
                <div className="flex flex-col w-1/10">
                    <h1>1. Who I am</h1>
                    <img src={KaushikPic} alt="Kaushik Musale Profile Picture" className="h-45 w-35 rounded-lg" />
                </div>
                <div className="flex flex-col justify-center w-9/10 pl-10">
                    <h2>A little introduction</h2>
                    <p>A short personal introduction covering your educational background, interests, experience, leadership, and passion for technology.</p>
                </div>
            </div>
        </div>
    );
}

export default About;