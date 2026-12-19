import WhatDevstormIsFor from "../components/Devstorm Page/WhatDevstormIsFor";
import WhatIsDevstorm from "../components/Devstorm Page/WhatIsDevstorm";

function Devstorm() {
    return (
        <div className="flex flex-col gap-3">
            <WhatIsDevstorm />
            <WhatDevstormIsFor />
        </div>
    );
}

export default Devstorm;