function AllProject() {
    return (
        <div className="bg-[#084ba5] flex flex-col gap-2 p-5 rounded-lg">
            <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-white p-3 text-[#084ba5] gap-2 rounded-lg flex flex-col items-center">
                    <iframe src="https://www.youtube.com/embed/zLJoVRleOuc" title="Build a full stack project with NextJS and AI integration" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen className="w-64 md:w-112 h-36 md:h-63"/>
                    <h1 className="text-2xl font-bold">Full Stack Project Title</h1>
                    <p className="text-xl">Let's build a full stack application that uses nextjs. We will write our own Auth system, JWT tokens, sessions, AuthJS and will learn to build complete project that includes AI integration. It's really a fun project.</p>
                </div>
                <div className="bg-white p-3 text-[#084ba5] gap-2 rounded-lg flex flex-col items-center">
                    <iframe src="https://www.youtube.com/embed/ilTPFVGeNQU" title="5 Beginner Cybersecurity Projects to ACTUALLY Get You HIRED" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen className="w-64 md:w-112 h-36 md:h-63"/>
                    <h1 className="text-2xl font-bold">Cybersecurity Project Title</h1>
                    <p className="text-xl">Start a non-Technical Cyber Security Career! Get lifetime access to GRC Mastery Training Course: https://grcmastery.com FREE Cyber Security Resume/CV: https://unixguy.com/free</p>
                </div>
                <div className="bg-white p-3 text-[#084ba5] gap-2 rounded-lg flex flex-col items-center">
                    <iframe src="https://www.youtube.com/embed/L3OmeClSiQ0" title="Build an AI Powered Social Media Automation Platform Using MERN Stack | AI Project Tutorial" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen className="w-64 md:w-112 h-36 md:h-63" />
                    <h1 className="text-2xl font-bold">Social Media Project Title</h1>
                    <p className="text-xl">Learn How to Build an AI Powered Social Media Automation Platform Using MERN Stack | AI Project Tutorial step by step</p>
                </div>
                <div className="bg-white p-3 text-[#084ba5] gap-2 rounded-lg flex flex-col items-center">
                    <iframe src="https://www.youtube.com/embed/pKnmaU1zhUI" title="Build a Coffee Shop Network in Cisco Packet Tracer (Step-by-Step)" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen className="w-64 md:w-112 h-36 md:h-63" />
                    <h1 className="text-2xl font-bold">Networking Project Title</h1>
                    <p className="text-xl">In this video, we'll design and configure a complete small business network for a coffee shop using Cisco Packet Tracer. Instead of simply following commands, we'll approach this project like a real network deployment by identifying business requirements, designing the topology, configuring the network, and verifying that everything works from end to end.</p>
                </div>
            </div>
        </div>
    );
}

export default AllProject;