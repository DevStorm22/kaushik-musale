import Message from "../../../../assets/Admin/email.png";
function MessageCard({newMessage}) {
    return (
        <div className="flex flex-col gap-2 text-white bg-[#084ba5] p-3 rounded-lg">
            <div className="flex justify-between">
                <div className="text-lg">New Messages</div>
                <div>
                    <img src={Message} className="size-8" alt="Visitors" />
                </div>
            </div>
            <div className="text-3xl font-bold">{newMessage}</div>
            <div className="text-xl">Total unread messages received through your portfolio contact form.</div>
        </div>
    );
}

export default MessageCard;