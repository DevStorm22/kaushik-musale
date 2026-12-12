import { useState } from "react";
import menu from "../assets/Others/menu.png"

function NavigationBar() {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <nav>
            <div className="flex justify-end md:hidden">
                <button className="flex item-center justify-center" onClick={() => setIsOpen(!isOpen)} aria-label={isOpen? "Close Menu": "Open Menu"} aria={isOpen}>
                    {isOpen? (<span className="text-3xl text-white">x</span>) : (<img src={menu} alt="Menu Icon" className="size-8"/>)}
                </button>
            </div>
            <ul className={`${isOpen ? "flex" : "hidden"} flex-col items-end gap-2 rounded-lg bg-[#084ba5] p-4 text-white shadow-lg md:static md:flex md:flex-row md:w-auto md:items-center md:gap-4 md:bg-transparent md:shadow-none md:p-2 md:text-2xl`}>
                <li><a className="block px-4 py-2 hover:text-white hover:bg-[#084ba5] rounded-lg md:px-3" href="/">Home</a></li>
                <li><a className="block px-4 py-2 hover:text-white hover:bg-[#084ba5] rounded-lg md:px-3" href="/about">About</a></li>
                <li><a className="block px-4 py-2 hover:text-white hover:bg-[#084ba5] rounded-lg md:px-3" href="/contact">Contact</a></li>
                <li><a className="block px-4 py-2 hover:text-white hover:bg-[#084ba5] rounded-lg md:px-3" href="/achievements">Achievements</a></li>
                <li><a className="block px-4 py-2 hover:text-white hover:bg-[#084ba5] rounded-lg md:px-3" href="/work">Work</a></li>
                <li><a className="block px-4 py-2 hover:text-white hover:bg-[#084ba5] rounded-lg md:px-3" href="/devstorm">Devstorm</a></li>
            </ul>
        </nav>
    );
}

export default NavigationBar;