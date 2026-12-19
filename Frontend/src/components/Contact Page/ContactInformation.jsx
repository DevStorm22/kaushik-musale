import LinkedInIcon from "../../assets/Social Media/linkedin.png";
import GitHubIcon from "../../assets/Social Media/github.png"
import EmailIcon from "../../assets/Social Media/gmail.png"
import PhoneIcon from "../../assets/Social Media/phone.png"
import WhatsAppIcon from "../../assets/Social Media/whatsapp.png"
import XIcon from "../../assets/Social Media/twitter.png"
import InstagramIcon from "../../assets/Social Media/instagram.png"
import FacebookIcon from "../../assets/Social Media/facebook.png"
function ContactInformation() {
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
    );
}

export default ContactInformation;