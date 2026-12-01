import TypeWriterEffect from "../components/TypeWritterEffects";
import KaushikImage from "../assets/mypic.png";
import LinkedInImage from "../assets/linkedin.png";
import GitHubImage from "../assets/github.png";
import TwitterImage from "../assets/twitter.png";
import InstagramImage from "../assets/instagram.png";
import FacebookImage from "../assets/facebook.png";
import WhatsappImage from "../assets/whatsapp.png";
import PhoneImage from "../assets/phone.png";
import EmailImage from "../assets/gmail.png";
function Hero() {
  return (
    <div className="bg-[#084ba5] flex gap-5 p-5 m-2 w-full rounded-xl">
      {/* Left Side */}
      <div className="flex flex-col w-3/5 h-full rounded-xl gap-5 items-start">
        <h2 className="text-2xl text-white">Hello I'm,</h2>
        <h1 className="text-5xl text-white font-bold">Kaushik Musale</h1>
        <TypeWriterEffect />
        <div className="flex gap-3">
          <button className="bg-white text-[#084ba5] text-xl font-bold p-3 rounded-xl cursor-pointer">
            View My Work
          </button>
          <button className="border-2 border-white text-white text-xl font-bold p-3 rounded-xl cursor-pointer">
            Contact Me
          </button>
        </div>
        <div className="flex gap-3 bg-white p-2 rounded-lg">
          {/* Social Media Links */}
          <a
            href="https://www.linkedin.com/in/kaushik-musale/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src={LinkedInImage} className="w-10 h-10" />
          </a>
          <a
            href="https://github.com/DevStorm22/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src={GitHubImage} className="w-10 h-10" />
          </a>
          <a
            href="mailto:kaushikmusalework@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src={EmailImage} className="w-10 h-10" />
          </a>
          <a href="tel:7499472206" target="_blank" rel="noopener noreferrer">
            <img src={PhoneImage} className="w-10 h-10" />
          </a>
          <a
            href="https://wa.me/7499472206"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src={WhatsappImage} className="w-10 h-10" />
          </a>
          <a
            href="https://x.com/KaushikMusale/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src={TwitterImage} className="w-10 h-10" />
          </a>
          <a
            href="https://www.instagram.com/devstorm_community/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src={InstagramImage} className="w-10 h-10" />
          </a>
          <a
            href="https://www.facebook.com/share/1JBoT682Fb/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src={FacebookImage} className="w-10 h-10" />
          </a>
        </div>
      </div>
      {/* Right Side */}
      <div className="flex w-2/5 justify-center items-center rounded-xl">
        <img
          src={KaushikImage}
          alt="Kaushik Musale"
          className="rounded-full size-75"
        />
      </div>
    </div>
  );
}

export default Hero;
