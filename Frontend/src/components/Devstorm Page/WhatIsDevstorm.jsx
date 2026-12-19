function WhatIsDevstorm() {
    const services = [
        "Web Development",
        "Digital Media",
    ];

    return (
        <div className="bg-[#084ba5] flex flex-col gap-2 p-5 w-full rounded-lg text-white">
            <h1 className="text-xl">INTRODUCING</h1>
            <h2 className="text-3xl">DEVSTORM</h2>
            <h3 className="text-2xl">A Digital Brand. A Growing Vision.</h3>
            <p>Building digital experiences and helping brands grow their online presence.</p>
            <div className="flex gap-2 font-semibold md:gap-5">
                {
                    services.map((service, index) => (
                        <div key={index} className="bg-white rounded-4xl px-4 py-2 text-[#084ba5]">
                            {service}
                        </div>
                    ))
                }
            </div>
        </div>
    );
}

export default WhatIsDevstorm;