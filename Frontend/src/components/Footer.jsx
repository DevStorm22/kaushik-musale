import LinkedInIcon from "../assets/Social Media/linkedin.png";
import GitHubIcon from "../assets/Social Media/github.png"
import EmailIcon from "../assets/Social Media/gmail.png"
import PhoneIcon from "../assets/Social Media/phone.png"
import WhatsAppIcon from "../assets/Social Media/whatsapp.png"
import XIcon from "../assets/Social Media/twitter.png"
import InstagramIcon from "../assets/Social Media/instagram.png"
import FacebookIcon from "../assets/Social Media/facebook.png"
function Footer() {
    const navLinks = [
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
        { name: "Contact", path: "/contact" },
        { name: "Achievements", path: "/achievements" },
        { name: "Work", path: "/work" },
        { name: "Devstorm", path: "/devstorm" },
    ];
    
    const socialMediaLinks = [
        { icon: LinkedInIcon, name: "LinkedIn", path: "https://www.linkedin.com/in/kaushik-musale/", },
        { icon: GitHubIcon, name: "GitHub", path: "https://github.com/DevStorm22/", },
        { icon: EmailIcon, name: "Email", path: "mailto:kaushikmusalework@gmail.com", },
        { icon: PhoneIcon, name: "Contact", path: "tel:7499472206", },
        { icon: WhatsAppIcon, name: "WhatsApp", path: "https://wa.me/7499472206", },
        { icon: XIcon, name: "Twitter(X)", path: "https://x.com/KaushikMusale/", },
        { icon: InstagramIcon, name: "Instagram", path: "https://www.instagram.com/devstorm_community/", },
        { icon: FacebookIcon, name: "Facebook", path: "https://www.facebook.com/share/1JBoT682Fb/", },
    ];
    
    return (
        <div className="flex flex-col px-5 py-2 rounded-lg text-white bg-[#084ba5] gap-5 text-lg">
            <div className="flex flex-col items-center w-full gap-3">
                <h1 className="font-bold text-xl md:text-3xl">My Philosophy</h1>
                <p>Technology is more than just writing code, it's about solving problems, exploring possibilities, and creating meaningful experiences. I believe in continuous learning, practical experimentation, and building solutions that make a difference.</p>
            </div>
            <div className="flex flex-row justify-center w-full p-20 gap-20">
                <div className="flex flex-col gap-3">
                    <h1 className="font-bold text-xl md:text-3xl text-left">Explore</h1>
                    <ul>{navLinks.map((link, index) => (
                        <li key={index}>
                            <a target="_blank" href={link.path}>
                                {link.name}
                            </a>
                        </li>
                    ))}</ul>
                </div>
                <div className="flex flex-col gap-3">
                    <h1 className="font-bold text-xl md:text-3xl">Get in touch</h1>
                    <ul className="flex flex-col">
                        {socialMediaLinks.map((link, index) => (
                            <li key={index}>
                                <a target="_blank" href={link.path} className="flex items-center gap-3"><img src={link.icon} className="size-5" />{link.name}</a>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
            <div className="flex justify-between md:text-lg">
                <div className="font-bold">Kaushik Musale</div>
                <div>&copy; 2026 All rights reserved.</div>
            </div>
        </div>
    );
}

export default Footer;