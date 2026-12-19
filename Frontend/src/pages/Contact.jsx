import ContactInformation from "../components/Contact Page/ContactInformation";
import SendAMessage from "../components/Contact Page/SendAMessage";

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
                <SendAMessage />
            </div>
        </div>
    );
}

export default Contact;