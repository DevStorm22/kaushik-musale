import TypeWriterEffect from "../Home Page/TypeWritterEffects.jsx";
import KaushikImage from "../../assets/Others/mypic.png";
import LinkedInImage from "../../assets/Social Media/linkedin.png";
import GitHubImage from "../../assets/Social Media/github.png";
import TwitterImage from "../../assets/Social Media/twitter.png";
import InstagramImage from "../../assets/Social Media/instagram.png";
import FacebookImage from "../../assets/Social Media/facebook.png";
import WhatsappImage from "../../assets/Social Media/whatsapp.png";
import PhoneImage from "../../assets/Social Media/phone.png";
import EmailImage from "../../assets/Social Media/gmail.png";
import { useNavigate } from 'react-router';
function Hero() {
  const navigate = useNavigate();
  return (
    <div className="bg-[#084ba5] flex flex-col gap-2 md:gap-0 p-5 w-full rounded-lg">
      <div className="w-full flex">
        {/* Left Side */}
        <div className="flex flex-col w-3/5 h-full rounded-xl gap-2 md:gap-5 items-start">
          <h2 className="text-lg md:text-2xl text-white">Hello I'm,</h2>
          <h1 className="text-2xl md:text-5xl text-white font-bold">Kaushik Musale</h1>
          <TypeWriterEffect />
          <div className="flex flex-col md:flex-row gap-3">
            <button className="bg-white text-[#084ba5] text-xl font-bold p-3 rounded-xl cursor-pointer" onClick={() => navigate("/work")}>
              View My Work
            </button>
            <button className="border-2 border-white text-white text-xl font-bold p-3 rounded-xl cursor-pointer" onClick={() => navigate("/contact")}>
              Contact Me
            </button>
          </div>
          <div className="hidden md:flex gap-2 md:gap-3 md:p-2">
            {/* Social Media Links */}
            <a
              href="https://www.linkedin.com/in/kaushik-musale/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src={LinkedInImage} className="size-7" />
            </a>
            <a
              href="https://github.com/DevStorm22/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src={GitHubImage} className="size-7" />
            </a>
            <a
              href="mailto:kaushikmusalework@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src={EmailImage} className="size-7" />
            </a>
            <a href="tel:7499472206" target="_blank" rel="noopener noreferrer">
              <img src={PhoneImage} className="size-7" />
            </a>
            <a
              href="https://wa.me/7499472206"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src={WhatsappImage} className="size-7" />
            </a>
            <a
              href="https://x.com/KaushikMusale/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src={TwitterImage} className="size-7" />
            </a>
            <a
              href="https://www.instagram.com/devstorm_community/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src={InstagramImage} className="size-7" />
            </a>
            <a
              href="https://www.facebook.com/share/1JBoT682Fb/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src={FacebookImage} className="size-7" />
            </a>
          </div>
        </div>
        {/* Right Side */}
        <div className="flex w-2/5 justify-end items-center rounded-xl">
          <img
            src={KaushikImage}
            alt="Kaushik Musale"
            className="rounded-full md:size-75"
          />
        </div>
      </div>
      <div className="flex md:hidden gap-3 p-2">
        {/* Social Media Links */}
        <a
          href="https://www.linkedin.com/inkaushik-musale/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img src={LinkedInImage} className="size-7" />
        </a>
        <a
          href="https://github.com/DevStorm22/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img src={GitHubImage} className="size-7" />
        </a>
        <a
          href="mailto:kaushikmusalework@gmail.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img src={EmailImage} className="size-7" />
        </a>
        <a href="tel:7499472206" target="_blank" rel="noopener noreferrer">
          <img src={PhoneImage} className="size-7" />
        </a>
        <a
          href="https://wa.me/7499472206"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img src={WhatsappImage} className="size-7" />
        </a>
        <a
          href="https://x.com/KaushikMusale/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img src={TwitterImage} className="size-7" />
        </a>
        <a
          href="https://www.instagram.comdevstorm_community/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img src={InstagramImage}  className="size-7" />
        </a>
        <a
          href="https://www.facebook.com/share/1JBoT682Fb/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img src={FacebookImage} className="size-7" />
        </a>
        </div>
    </div>
  );
}

export default Hero;
