
import profileImage from "../../assets/Devstorm/cropped_circle_image.png";
import NavigationBar from "./Home Page/NavigationBar.jsx";

function Header() {
  return (
    <header className="w-full">
      <div className="flex w-full flex-col rounded-xl bg-[#084ba5] p-2">

        {/* Top row */}
        <div className="flex w-full items-center justify-between">
          {/* Profile */}
          <div className="flex min-w-0 flex-1 items-center gap-2 p-2 md:gap-4 md:p-4">
            <div className="size-12 shrink-0 rounded-full bg-white sm:size-14 lg:size-18">
              <img
                src={profileImage}
                alt="Kaushik Musale"
                className="h-full w-full rounded-full border border-white object-cover"
              />
            </div>

            <h1 className="whitespace-nowrap text-lg font-bold text-white sm:text-2xl lg:text-4xl">
              Kaushik Musale
            </h1>
          </div>

          {/* Navigation button and desktop links */}
          <NavigationBar />
        </div>
      </div>
    </header>
  );
}

export default Header;
