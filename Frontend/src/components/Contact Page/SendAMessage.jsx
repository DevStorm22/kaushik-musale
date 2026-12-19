function SendAMessage() {
    return (
        <div className="md:w-1/2 md:pl-7 justify-center text-center rounded-lg items-center gap-2">
            <h1 className="font-bold text-3xl">Send a Message</h1>
            <form className="flex flex-col w-full text-xl text-left gap-5" action="" method="post">
                <div className="flex flex-col gap-2">
                    <label htmlFor="">Full Name :</label>
                    <input type="text" placeholder="Enter your full name" className="border-1 border-white rounded-lg p-2" />
                </div>
                <div className="flex flex-col gap-2">
                    <label htmlFor="">Email Address :</label>
                    <input type="email" placeholder="Enter your email address" className="border-1 border-white rounded-lg p-2" />
                </div>
                <div className="flex flex-col gap-2">
                    <label htmlFor="">Subject :</label>
                    <input type="text" placeholder="Enter your subject" className="border-1 border-white rounded-lg p-2" />
                </div>
                <div className="flex flex-col gap-2">
                    <label htmlFor="">Message :</label>
                    <textarea name="messagebox" cols="30" placeholder="Enter your message" className="border-1 border-white rounded-lg p-2" />
                </div>
                <div className="flex justify-center">
                    <button className="w-full py-3 px-10 border-1 hover:border-white cursor-pointer hover:bg-[#084ba5] hover:text-white rounded-lg font-bold bg-white text-[#084ba5]">Send Message</button>
                </div>
            </form>
        </div>
    );
}

export default SendAMessage;