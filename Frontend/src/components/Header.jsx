import profileImage from "../assets/Devstorm/cropped_circle_image.png";
import NavigationBar from "./NavigationBar";

function Header() {
  return (
    <header>
      <div className="bg-[#084ba5] flex w-full p-2 justify-between items-center rounded-xl">
        <div className="flex m-2 items-center p-2 gap-2 md:p-4 md:gap-4">
          <div className="rounded-full bg-white size-12 sm:size-14 lg:size-18 shrink-0">
            <img
              src={profileImage}
              alt="Profile"
              className="rounded-full border-1 border-white"
            />
          </div>
          <h1 className="text-xl sm:text-2xl lg:text-4xl font-bold text-white">Kaushik Musale</h1>
        </div>
        <NavigationBar />
      </div>
    </header>
  );
}

export default Header;
