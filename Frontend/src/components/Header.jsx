import profileImage from "../assets/Devstorm/cropped_circle_image.png";
import NavigationBar from "./NavigationBar";

function Header() {
  return (
    <header>
      <div className="bg-[#084ba5] flex width-full p-2 justify-between items-center rounded-xl">
        <div className="flex m-2 items-center p-4 gap-4">
          <div className="items-center rounded-full bg-white size-18">
            <img
              src={profileImage}
              alt="Profile"
              className="rounded-full border-1 border-white"
            />
          </div>
          <h1 className="text-4xl font-bold text-white">Kaushik Musale</h1>
        </div>
        <NavigationBar />
      </div>
    </header>
  );
}

export default Header;
