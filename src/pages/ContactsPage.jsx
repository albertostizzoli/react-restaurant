import Contacts from "../components/contacts/ContactsComponent";
import { usePageTitle } from "../hooks/usePageTitle";

function ContactsPage() {
    usePageTitle("meta.contacts");
    return (
        <section>
            <Contacts></Contacts>
        </section>
    );
}

export default ContactsPage;
