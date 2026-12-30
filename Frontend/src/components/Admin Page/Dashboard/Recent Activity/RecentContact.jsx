import Contact from "../../../../assets/Admin/email.png";
function RecentContact() {
    return (
        <div className="flex flex-col w-full p-3 rounded-lg gap-5 bg-[#084ba5] text-white">
            <h1 className="text-xl font-bold">Recent Contacts</h1>
            <div className="flex flex-col">
                <img src={Contact} className="size-5" />
                <p className="text-xl">Last visitor message</p>
            </div>
            <p className="text-lg">Contact list / Empty State</p>
        </div>
    );
}

export default RecentContact;