import profileImage from "../../assets/Devstorm/cropped_circle_image.png"
import logout from "../../assets/Others/logout.png"
function Topbar({onLogout}) {
    return (
        <div className="flex bg-[#084ba5] w-full rounded-lg p-5 text-white gap-2 items-center justify-between">
            <div className="flex min-w-0 flex-1 items-center gap-2 p-2 md:gap-4 md:p-4">
                <div className="flex flex-col gap-2">
                    <h1 className="whitespace-nowrap text-lg font-bold text-white sm:text-2xl lg:text-4xl">
                        DevStorm
                    </h1>
                    <h2 className="text-xl">
                        Welcome to Admin Dashboard!
                    </h2>
                </div>
            </div>
            <div className="flex gap-5 items-center">
                <div className="size-12 shrink-0 rounded-full bg-white sm:size-14 lg:size-18">
                    <img src={profileImage} alt="Kaushik Musale" className="h-full w-full rounded-full border border-white object-cover" />
                </div>
                <div className="flex flex-col gap-1">
                    <h1 className="text-2xl">Kaushik Musale</h1>
                    <p>Owner</p>
                </div>
                <div className="flex">
                    <button className="size-7 cursor-pointer" onClick={onLogout}>
                        <img src={logout} alt="Logout" />
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Topbar;