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
        <div className="w-[75%] bg-green-300">
            {pages[selectedPage]}
        </div>
    );
}

export default Mainbar;