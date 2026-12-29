import lock from "../../../assets/Admin/padlock.png";
import view from "../../../assets/Admin/view.png";
import hide from "../../../assets/Admin/hide.png";
import { useState } from "react";

function AccountAndSecurity() {
    const [viewCurrentPassword, setViewCurrentPassword] = useState(false);
    const [viewNewPassword, setViewNewPassword] = useState(false);
    const [viewConfirmPassword, setViewConfirmPassword] = useState(false);
    return (
        <div className="flex flex-col p-3 justify-between gap-3 bg-white text-[#084ba5] rounded-lg">
            <h1 className="text-3xl font-bold">02. Account And Security</h1>
            <div className="flex justify-between">
                <div className="flex flex-col gap-2">
                    <h2 className="text-2xl font-bold">Change Password</h2>
                    <p className="text-xl">Update your admin login password</p>
                </div>
                <div className="flex size-7 justify-center">
                    <img src={lock} />
                </div>
            </div>
            <div className="flex flex-col gap-2">
                <p className="text-xl font-bold">Current Password</p>
                <div className="flex justify-between border-2 border-[#084ba5] rounded-lg p-2">
                    <input type={viewCurrentPassword ? "text" : "password"} placeholder="Kaushik Musale" value="Kaushik Musale" className="w-full focus:border-0 focus:outline-none focus:ring-0"/>
                    <button onClick={() => (setViewCurrentPassword(!viewCurrentPassword))} className="size-8">
                        <img src={viewCurrentPassword ? hide : view} className="cursor-pointer"/>
                    </button>
                </div>
            </div>
            <div className="flex flex-col gap-2">
                <p className="text-xl font-bold">New Password</p>
                <div className="flex justify-between border-2 border-[#084ba5] rounded-lg p-2">
                    <input type={viewNewPassword ? "text" : "password"} placeholder="Kaushik Musale" value="" className="w-full focus:border-0 focus:outline-none focus:ring-0"/>
                    <button onClick={() => (setViewNewPassword(!viewNewPassword))} className="size-8">
                        <img src={viewNewPassword ? hide : view} className="cursor-pointer"/>
                    </button>
                </div>
            </div>
            <div className="flex flex-col gap-2">
                <p className="text-xl font-bold">Confirm New Password</p>
                <div className="flex justify-between border-2 border-[#084ba5] rounded-lg p-2">
                    <input type={viewConfirmPassword ? "text" : "password"} placeholder="Kaushik Musale" className="w-full focus:border-0 focus:outline-none focus:ring-0" value="" />
                    <button onClick={() => (setViewConfirmPassword(!viewConfirmPassword))} className="size-8">
                        <img src={viewConfirmPassword ? hide : view} className="cursor-pointer"/>
                    </button>
                </div>
            </div>
        </div>
    );
}

export default AccountAndSecurity;