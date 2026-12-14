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
        { name: "LinkedIn", path: "https://www.linkedin.com/in/kaushik-musale/", account: "kaushik-musale"},
        { name: "GitHub", path: "https://github.com/DevStorm22/", account: "DevStorm22"},
        { name: "Email", path: "mailto:kaushikmusalework@gmail.com", account: "kaushikmusalework@gmail.com"},
        { name: "Contact", path: "tel:7499472206", account: "+91 7499472206"},
        { name: "WhatsApp", path: "https://wa.me/7499472206", account: "+91 7499472206"},
        { name: "Twitter(X)", path: "https://x.com/KaushikMusale/", account: "KaushikMusale"},
        { name: "Instagram", path: "https://www.instagram.com/devstorm_community/", account: "devstorm_community"},
        { name: "Facebook", path: "https://www.facebook.com/share/1JBoT682Fb/", account: "Kaushik Musale"},
    ];
    return (
        <div className="flex flex-col px-5 py-2 rounded-lg text-white bg-[#084ba5] gap-3 text-lg">
            <div className="flex flex-col md:h-70 md:flex-row items-center w-full gap-5">
                <div className="flex flex-col items-center w-full md:w-1/3 gap-3">
                    <h1 className="font-bold text-xl md:text-3xl">My Philosophy</h1>
                    <p>Technology is more than just writing code, it's about solving problems, exploring possibilities, and creating meaningful experiences. I believe in continuous learning, practical experimentation, and building solutions that make a difference.</p>
                </div>
                <div className="md:flex w-full h-0.5 md:h-full md:w-0.5 bg-white rounded-lg" />
                <div className="flex flex-col w-full md:w-1/3 items-center gap-3">
                    <h1 className="font-bold text-xl md:text-3xl">Explore</h1>
                    <ul>{navLinks.map((link) => (
                        <li>
                            <a target="_blank" href={link.path}>
                                {link.name}
                            </a>
                        </li>
                    ))}</ul>
                </div>
                <div className="md:flex w-full h-0.5 md:h-full md:w-0.5 bg-white rounded-lg" />
                <div className="flex flex-col w-full md:w-1/3 items-center gap-3">
                    <h1 className="font-bold text-xl md:text-3xl">Get in touch</h1>
                    <ul>
                        {socialMediaLinks.map((link) => (
                            <li>
                                {link.name}: <a target="_blank" href={link.path}><u>{link.account}</u></a>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
            <div className="flex w-full h-0.5 bg-white rounded-lg"></div>
            <div className="flex justify-between md:text-lg">
                <div className="font-bold">Kaushik Musale</div>
                <div>&copy; 2026 All rights reserved.</div>
            </div>
        </div>
    );
}

export default Footer;