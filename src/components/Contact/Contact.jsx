import { useDispatch } from 'react-redux';
import { deleteContact } from "../../redux/contactsOps";

export default function Contact({ data }) {
  const dispatch = useDispatch();

  const { id, name, phone } = data;

  return (
    <div className="contact-card">
      <div className="contact-info">
        <p className="contact-name">Name: {name}</p>
        <p className="contact-phone">Phone: {phone}</p>
      </div>
      <button 
        className="contact-delete-btn"
        type="button" 
        onClick={() => dispatch(deleteContact(id))}
      >
        Delete
      </button>
    </div>
  );
}