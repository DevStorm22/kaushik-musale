import WhatDevstormIsFor from "../components/Devstorm Page/WhatDevstormIsFor";
import WhatIsDevstorm from "../components/Devstorm Page/WhatIsDevstorm";
import WhatIsDevstormStory from "../components/Devstorm Page/WhatIsDevstormStory";

function Devstorm() {
    return (
        <div className="flex flex-col gap-3">
            <WhatIsDevstorm />
            <WhatDevstormIsFor />
            <WhatIsDevstormStory />
        </div>
    );
}

export default Devstorm;