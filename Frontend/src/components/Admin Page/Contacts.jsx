import ContactsFilters from "./Contacts/ContactFilter";
import ContactHeader from "./Contacts/ContactsHeader";
import ContactStatistics from './Contacts/ContactStatistics';
import MessageInbox from "./Contacts/MessageInbox";
import ContactPagination from './Contacts/ContactPagination';

function Contacts() {
    return (
        <div className="w-full flex flex-col items-stretch justify-start p-2 gap-3">
            <ContactHeader />
            <ContactStatistics />
            <ContactsFilters />
            <MessageInbox />
            <ContactPagination />
        </div>
    );
}
export default Contacts;