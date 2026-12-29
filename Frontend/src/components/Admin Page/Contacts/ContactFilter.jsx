import { useState } from "react";

function ContactsFilters() {
    const [contactType, setContactType] = useState("All");
    return (
        <div className="flex flex-col p-3 justify-between gap-3 bg-white text-[#084ba5] rounded-lg">
            <h1 className="text-3xl font-bold">Contacts Filters</h1>
            <div>
                <ul className="flex flex-wrap justify-center inline-flex gap-2 text-sm md:text-xl md:mt-2">
                    <li>
                        <button onClick={() => setContactType("All")} className={`${contactType === "All" ? "bg-[#084ba5] text-white" : ""} rounded-3xl cursor-pointer px-3 py-1 border-2 hover:border-white hover:bg-[#084ba5] hover:text-white`}>All</button>
                    </li>
                    <li>
                        <button onClick={() => setContactType("Unread")} className={`${contactType === "Unread" ? "bg-[#084ba5] text-white" : ""} rounded-3xl cursor-pointer px-3 py-1 border-2 hover:border-white hover:bg-[#084ba5] hover:text-white`}>Unread</button>
                    </li>
                    <li>
                        <button onClick={() => setContactType("Read")} className={`${contactType === "Read" ? "bg-[#084ba5] text-white" : ""} rounded-3xl cursor-pointer px-3 py-1 border-2 hover:border-white hover:bg-[#084ba5] hover:text-white`}>Read</button>
                    </li>
                    <li>
                        <button onClick={() => setContactType("Replied")} className={`${contactType === "Replied" ? "bg-[#084ba5] text-white" : ""} rounded-3xl cursor-pointer px-3 py-1 border-2 hover:border-white hover:bg-[#084ba5] hover:text-white`}>Replied</button>
                    </li>
                </ul>
            </div>
        </div>
    );
}

export default ContactsFilters;