import Development from "../../assets/Devstorm/code.png";
import SocialMedia from "../../assets/Devstorm/social.png";

function WhatDevstormIsFor() {
    return (
        <div className="bg-[#084ba5] p-5 flex gap-2 md:gap-5 w-full rounded-lg text-white justify-between">
            <div className="border-1 border-white w-1/2 rounded-lg p-5 flex flex-col gap-2">
                <div className="flex bg-white justify-center p-3 rounded-lg">
                    <img src={Development} alt="Development" className="size-15 md:size-20" />
                </div>
                <h1 className="text-2xl md:text-3xl">01. Web Development</h1>
                <p className="md:text-xl">Building modern, responsive, and functional websites.</p>
                <ul>
                    <li className="list-disc list-inside text-lg">Website Design</li>
                    <li className="list-disc list-inside text-lg">Website Development</li>
                    <li className="list-disc list-inside text-lg">Full Stack Development</li>
                </ul>
            </div>
            <div className="border-1 border-white w-1/2 rounded-lg p-5 flex flex-col gap-2">
                <div className="flex bg-white justify-center p-3 rounded-lg">
                    <img src={SocialMedia} alt="Social Media" className="size-15 md:size-20" />
                </div>
                <h1 className="text-2xl md:text-3xl">02. Digital Media</h1>
                <p className="md:text-xl">Creating engaging content and digital identities.</p>
                <ul>
                    <li className="list-disc list-inside text-lg">Social Media Management</li>
                    <li className="list-disc list-inside text-lg">Content Creation</li>
                    <li className="list-disc list-inside text-lg">Digital Branding</li>
                </ul>
            </div>
        </div>
    );
}
export default WhatDevstormIsFor;