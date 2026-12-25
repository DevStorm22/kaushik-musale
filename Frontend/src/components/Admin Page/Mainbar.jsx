import Dashboard from "./Dashboard";
import Analytics from "./Analytics";
import Projects from './Projects';
import Achievements from './Achievements';
import Testimonials from './Testimonials';
import Contacts from './Contacts';
import Settings from './Settings';

function Mainbar({selectedPage}) {
    const pages = { D: <Dashboard />, AN: <Analytics />, P: <Projects />, AC: <Achievements />, T: <Testimonials />, C: <Contacts />, S: <Settings />, };
    return (
        <div className="w-[75%] flex bg-[#084ba5] rounded-lg p-5 text-white gap-2 items-center justify-between">
            {pages[selectedPage]}
        </div>
    );
}

export default Mainbar;