import EnterpriseNetworkingLab from "../../assets/Work/Computer Networking/enterprise-networking-lab.mp4";
import ITDeptNetwork from "../../assets/Work/Computer Networking/IT_DEPT_network.mp4";
import VICModernHotelNetwork from "../../assets/Work/Computer Networking/vic-modern-hotel-network.mp4";
import XYZBranchNetworkDesign from "../../assets/Work/Computer Networking/xyz-branch-network-design.mp4";

function NetworkingProject() {
    const projectVideos = [
        { title: "Enterprise Networking Lab", videoLink: EnterpriseNetworkingLab, description: "A practical networking lab demonstrating enterprise network topology design, device configuration, routing, switching, and end-to-end connectivity using Cisco Packet Tracer.", },
        { title: "IT Department Network", videoLink: ITDeptNetwork, description: "A simulated IT department network showcasing structured network topology, device connectivity, IP configuration, and communication between connected systems.", },
        { title: "VIC Modern Hotel Network", videoLink: VICModernHotelNetwork, description: "A hotel network simulation demonstrating structured connectivity, network segmentation, device configuration, and communication across different hotel departments.", },
        { title: "XYZ Branch Network Design", videoLink: XYZBranchNetworkDesign, description: "A branch office network design demonstrating topology planning, IP addressing, device configuration, and secure connectivity between network segments.", },
    ];
    return (
        <div className="bg-[#084ba5] flex flex-col gap-2 p-5 rounded-lg">
            <div className="grid md:grid-cols-3 gap-4">
                {projectVideos.map((projectVideo, index) => (
                    <div className="bg-white p-3 text-[#084ba5] gap-2 rounded-lg flex flex-col items-center">
                        <video className="w-64 md:w-112 h-36 md:h-63 bg-black rounded-lg" src={projectVideo.videoLink} controls autoPlay loop muted/>
                        <h1 className="text-2xl font-bold">{projectVideo.title}</h1>
                        <p className="text-xl">{projectVideo.description}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default NetworkingProject;