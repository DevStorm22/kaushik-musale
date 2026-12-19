import LinkedInIcon from "../assets/Social Media/linkedin.png";
import GitHubIcon from "../assets/Social Media/github.png"
import EmailIcon from "../assets/Social Media/gmail.png"
import PhoneIcon from "../assets/Social Media/phone.png"
import WhatsAppIcon from "../assets/Social Media/whatsapp.png"
import XIcon from "../assets/Social Media/twitter.png"
import InstagramIcon from "../assets/Social Media/instagram.png"
import FacebookIcon from "../assets/Social Media/facebook.png"
function Contact() {
    const socialMediaLinks = [
        { icon: LinkedInIcon, name: "LinkedIn", path: "https://www.linkedin.com/in/kaushik-musale/", caption: "View Profile", },
        { icon: GitHubIcon, name: "GitHub", path: "https://github.com/DevStorm22/", caption: "Explore Repositories", },
        { icon: EmailIcon, name: "Email", path: "mailto:kaushikmusalework@gmail.com", caption: "Send Email", },
        { icon: PhoneIcon, name: "Contact", path: "tel:7499472206", caption: "Get in Touch", },
        { icon: WhatsAppIcon, name: "WhatsApp", path: "https://wa.me/7499472206", caption: "Message Me", },
        { icon: XIcon, name: "Twitter(X)", path: "https://x.com/KaushikMusale/", caption: "Follow Me", },
        { icon: InstagramIcon, name: "Instagram", path: "https://www.instagram.com/devstorm_community/", caption: "Follow on Instagram", },
        { icon: FacebookIcon, name: "Facebook", path: "https://www.facebook.com/share/1JBoT682Fb/", caption: "Connect on Facebook", },
    ];
    
    return (
        <div className="flex flex-col w-full bg-[#084ba5] rounded-lg p-3 gap-5 text-white">
            <div className="flex flex-col gap-2">
                <h1 className="font-bold text-xl">GET INTO TOUCH</h1>
                <h1 className="font-bold text-2xl md:text-3xl">Let's Start a Conversation.</h1>
                <p>Have an opportunity, protect idea, or question? Feel free to reach out.</p>
            </div>
            <div className="flex flex-col md:flex-row justify-between md:px-10 gap-5">
                <div className="md:w-1/2">
                    <div className="flex flex-col gap-3 items-center md:items-start">
                        <h1 className="font-bold text-3xl">Contact Information</h1>
                        <ul className="flex flex-col gap-3">
                            {socialMediaLinks.map((link, index) => (
                                <li key={index}>
                                    <a target="_blank" href={link.path} className="flex items-center gap-5">
                                        <img src={link.icon} className="size-7" />
                                        <div className="flex flex-col">
                                            <span className="text-lg md:text-xl">
                                                {link.name}
                                            </span>
                                            <span className="md:text-lg">
                                                {link.caption}
                                            </span>
                                        </div>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
                <div className="h-1 md:h-auto md:w-1 rounded-lg bg-white mx-2 md:mx-0 md:my-4"/>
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