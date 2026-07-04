import { useSelector } from 'react-redux';
import { selectFilteredContacts } from '../../redux/contactsSlice';
import Contact from '../Contact/Contact';

export default function ContactList() {
  const contacts = useSelector(selectFilteredContacts);

  if (!contacts || contacts.length === 0) {
    return (
      <div style={{ marginTop: '20px', color: '#666' }}>
        No contacts found. Try creating one!
      </div>
    );
  }

  return (
    <ul style={{ listStyle: 'none', padding: 0, marginTop: '20px' }}>
      {contacts.map((contact) => (
        <li key={contact.id} style={{ marginBottom: '10px' }}>
          <Contact data={contact} />
        </li>
      ))}
    </ul>
  );
}