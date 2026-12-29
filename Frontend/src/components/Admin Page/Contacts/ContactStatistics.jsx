import TotalMessages from './Contact Statistics/TotalMessage';
import UnreadMessages from './Contact Statistics/UnreadMessage';
import ReadMessages from './Contact Statistics/ReadMessage';
import RepliedMessages from './Contact Statistics/RepliedMessage';

function ContactStatistics() {
    return (
        <div className="flex flex-col bg-white gap-3 p-3 rounded-lg text-[#084ba5]">
            <h1 className="text-3xl font-bold">Contacts Statics</h1>
            <div className="grid grid-cols-2 gap-3">
                <TotalMessages />
                <UnreadMessages />
                <ReadMessages />
                <RepliedMessages />
            </div>
        </div>
    );
}

export default ContactStatistics;