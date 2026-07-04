import { useState } from "react";
import { useDispatch } from "react-redux";
import { addContact } from "../../redux/contactsOps";

export default function ContactForm() {
  const dispatch = useDispatch();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    dispatch(addContact({ name, phone }));

    setName("");
    setPhone("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="name">Name</label>
        <input
          type="text"
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          minLength={3}
          maxLength={50}
          required
        />
      </div>

      <div>
        <label htmlFor="phone">Number</label>
        <input
          type="tel"
          id="phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          minLength={3}
          maxLength={50}
          required
        />
      </div>

      <button type="submit">Add contact</button>
    </form>
  );
}
