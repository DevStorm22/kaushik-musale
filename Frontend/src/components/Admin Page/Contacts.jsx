import ContactsFilters from "./Contacts/ContactFilter";
import ContactHeader from "./Contacts/ContactsHeader";
import ContactStatistics from './Contacts/ContactStatistics';

function Contacts() {
    return (
        <div className="w-full flex flex-col items-stretch justify-start p-2 gap-3">
            <ContactHeader />
            <ContactStatistics />
            <ContactsFilters />
        </div>
    );
}
export default Contacts;