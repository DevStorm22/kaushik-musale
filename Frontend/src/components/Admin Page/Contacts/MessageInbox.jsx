function MessageInbox() {
    const messages = [
        { title: "Kaushik Musale", email: "kaushik@gmail.com", date: "29/12/2026", subject: "Web Development", message: "This is sample contact request", status: "read"},
        { title: "Kaushik Musale", email: "kaushik@gmail.com", date: "29/12/2026", subject: "Web Development", message: "This is sample contact request", status: "unread"},
        { title: "Kaushik Musale", email: "kaushik@gmail.com", date: "29/12/2026", subject: "Web Development", message: "This is sample contact request", status: "replied"},
    ];
    return (
        <div className="flex flex-col gap-3 p-3 bg-white text-[#084ba5] rounded-lg">
            <h1 className="text-3xl font-bold">Message Inbox</h1>
            <div className="grid grid-cols-2 rounded-lg gap-3">
                {
                    messages.map((message, index) => (
                        <div key={index} className="flex flex-col bg-[#084ba5] text-white p-3 gap-3 rounded-lg">
                            <div className="flex gap-3 justify-between">
                                <div className="flex flex-col w-[60%]">
                                    <div className="text-xl">
                                        <h1>{message.title}</h1>
                                    </div>
                                    <div className="flex text-lg gap-1 w-[28%]">
                                        <p>{message.email}</p>.
                                        <p>{message.date}</p>
                                    </div>
                                </div>
                                <div>
                                    <div className={`px-2 py-1 w-fit rounded-3xl text-sm ${message.status === "replied" ? "text-[#1C4629] bg-[#A1F7A7]" : message.status === "unread" ? "text-[#8B0000] bg-[#FF7F7F]" : message.status === "read" ? "text-[#FFCC00] bg-[#FFFFC5]" : "text-[#000000] bg-[#FFFFFF]"}`}>
                                        {message.status.toUpperCase()}
                                    </div>
                                </div>
                            </div>
                            <div>
                                <p>
                                    "{message.message}"
                                </p>
                            </div>
                            <div className="flex justify-end">
                                {message.status === "read" ? "reply & delete" : message.status === "unread" ? "view, mark as read & delete" : message.status === "replied" ? "delete" : ""}
                            </div>
                        </div>
                    ))
                }
            </div>
        </div>
    );
}

export default MessageInbox;