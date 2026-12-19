import ContactInformation from "../components/Contact Page/ContactInformation";

function Contact() {    
    return (
        <div className="flex flex-col w-full bg-[#084ba5] rounded-lg p-3 gap-5 text-white">
            <div className="flex flex-col gap-2">
                <h1 className="font-bold text-xl">GET INTO TOUCH</h1>
                <h1 className="font-bold text-2xl md:text-3xl">Let's Start a Conversation.</h1>
                <p>Have an opportunity, protect idea, or question? Feel free to reach out.</p>
            </div>
            <div className="flex flex-col md:flex-row justify-between md:px-10 gap-5">
                <ContactInformation />
                <div className="h-1 md:h-auto md:w-1 rounded-lg bg-white mx-2 md:mx-0 md:my-4" />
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
                        <div className="flex justify-center mx-5 md:mx-10">
                            <button className="py-3 px-10 border-1 hover:border-white cursor-pointer hover:bg-[#084ba5] hover:text-white rounded-lg font-bold bg-white text-[#084ba5]">Send</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default Contact;