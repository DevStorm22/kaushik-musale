import ProfilePic from "../../../assets/Others/mypic.png";
function ProfileSetting() {
    return (
        <div className="flex flex-col p-3 justify-between gap-3 bg-white text-[#084ba5] rounded-lg">
            <h1 className="text-3xl font-bold">01. Profile Settings</h1>
            <div className="flex gap-3">
                <div className="size-30">
                    <img src={ProfilePic} alt="Profile Pic" className="border-2 border-[#084ba5] rounded-full" />
                </div>
                <div className="flex flex-col gap-2 justify-center">
                    <h2 className="text-2xl font-bold">Kaushik Musale</h2>
                    <h3 className="text-xl">Owner | Administrator</h3>
                    <p className="text-lg font-bold">Change Photo</p>
                </div>
            </div>
            <div className="flex flex-col gap-3">
                <div className="flex flex-col gap-2">
                    <p className="text-xl font-bold">Full Name :</p>
                    <input type="text" placeholder="Kaushik Musale" value="Kaushik Musale" className="p-2 border-2 border-[#084ba5] rounded-lg" />
                </div>
                <div className="flex flex-col gap-2">
                    <p className="text-xl font-bold">Email ID :</p>
                    <input type="email" placeholder="kaushikmusalework@gmail.com" value="kaushikmusalework@gmail.com" className="p-2 border-2 border-[#084ba5] rounded-lg" />
                </div>
                <div className="flex flex-col gap-2">
                    <p className="text-xl font-bold">Phone No. :</p>
                    <input type="tel" placeholder="+91 74994 72206" value="+91 74994 72206" className="p-2 border-2 border-[#084ba5] rounded-lg" />
                </div>
            </div>
        </div>
    );
}

export default ProfileSetting;