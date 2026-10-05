import { contacts } from "@/data/contacts";
import { ContactCard } from "./ContactCard";

export function ContactList() {
  return (
    <section className="pt-4">
      <ul>
        {contacts.map((contact) => (
          <li key={contact.id}>
            <ContactCard contact={contact} />
          </li>
        ))}
      </ul>
    </section>
  );
}
