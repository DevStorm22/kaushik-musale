
import React from "react";

import Idea from "../../assets/Devstorm/idea.png";
import Code from "../../assets/Devstorm/computer.png";
import Rocket from "../../assets/Devstorm/start-up.png";

const storyMilestones = [
  {
    number: "01",
    title: "The Beginning",
    subtitle: "An Identity with a Vision",
    description: "DevStorm started as my personal identity, bringing together my interests in technology, creativity, and digital innovation. I wanted a name that could represent my skills, ideas, and professional journey.",
    icon: Idea,
  },
  {
    number: "02",
    title: "Turning Skills into Services",
    subtitle: "From Passion to Professional Work",
    description: "As my skills and experience developed, DevStorm evolved into a platform through which I could offer professional services. I began focusing on Web Development and Digital Media, combining technical knowledge with creative execution to deliver meaningful digital solutions.",
    icon: Code,
  },
  {
    number: "03",
    title: "Growing the Vision",
    subtitle: "Building Beyond the Present",
    description: "DevStorm is continuously evolving. While Web Development and Digital Media are its current service areas, the vision extends further. I aim to explore new opportunities, develop additional capabilities, and introduce more services as the brand grows.",
    icon: Rocket,
  },
];

const DevStormStory = () => {
  return (
    <div className="rounded-lg relative overflow-hidden text-white bg-[#084ba5] p-5">
      <div className="pointer-events-none absolute -right-40 top-20 h-80 w-80 rounded-full bg-[#084ba5]" />
      <div className="relative mx-auto max-w-7xl">
        <div className="mb-16 max-w-3xl">
          <span className="mb-4 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em]">
            <span className="h-1.5 w-8 text-white rounded-full bg-white" />
            <p className="text-white">The Story Behind DevStorm</p>
          </span>
          <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            Every Brand Has a
            <span className="block text-white">
              Beginning.
            </span>
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-8 text-white sm:text-lg"> DevStorm is more than a name. It represents my journey of turning technical skills, creativity, and ideas into meaningful digital services.</p>
        </div>
        <div className="relative">
          <div className="absolute bottom-8 left-5 top-8 w-px bg-white sm:left-6" />
          <div className="space-y-10 sm:space-y-14">
            {storyMilestones.map((item) => (
              <div key={item.number} className="group relative flex gap-5 sm:gap-8">
                <div className="relative z-10 flex shrink-0 items-start">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border-4 border-white shadow-md transition duration-300 group-hover:scale-110 sm:h-12 sm:w-12">
                    <img src={item.icon} alt={`${item.title} icon`} className="h-5 w-5 object-contain brightness-0 invert sm:h-6 sm:w-6"/>
                  </div>
                </div>
                <div className="min-w-0 flex-1 rounded-2xl bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 sm:p-7 lg:p-8">
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                    <span className="text-sm font-bold tracking-widest text-[#084ba5]">
                      STORY / {item.number}
                    </span>
                    <span className="text-xl font-semibold text-[#084ba5] transition">
                      ↗
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold text-[#084ba5]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#084ba5]">
                    {item.subtitle}
                  </p>
                  <p className="mt-4 max-w-3xl text-sm leading-7 text-[#084ba5]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="relative mt-20 overflow-hidden rounded-3xl bg-white px-6 py-12 text-center sm:px-12 sm:py-16 text-[#084ba5]">
          <div className="relative">
            <span className="text-xs font-semibold uppercase tracking-[0.25em]">
              The Journey Continues
            </span>
            <h3 className="mt-5 text-3xl font-bold">
              Build. Create. Evolve.
            </h3>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 sm:text-base">One identity. Endless possibilities. DevStorm continues to grow with every idea, project, and opportunity.</p>
            <div className="mt-8 inline-flex items-center gap-2 text-sm font-semibold">
              The Future of DevStorm
              <span>↓</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DevStormStory;
