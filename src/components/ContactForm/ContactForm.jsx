
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { nanoid } from '@reduxjs/toolkit';
import { addContact } from '../../redux/contactsSlice';
import './ContactForm.css';

const ContactForm = () => {
  const [name, setName] = useState('');
  const [number, setNumber] = useState('');

  const dispatch = useDispatch();
  const contacts = useSelector(state => state.contacts.contacts);

  const handleSubmit = event => {
    event.preventDefault();

    const normalizedName = name.trim();
    const normalizedNumber = number.trim();

    if (!normalizedName || !normalizedNumber) {
      return;
    }

    const isDuplicate = contacts.some(
      contact =>
        contact.name.toLowerCase() === normalizedName.toLowerCase()
    );

    if (isDuplicate) {
      alert(`${normalizedName} is already in contacts`);
      return;
    }

    dispatch(
      addContact({
        id: nanoid(),
        name: normalizedName,
        number: normalizedNumber,
      })
    );

    setName('');
    setNumber('');
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label className="form-label">
        Name
        <input
          type="text"
          value={name}
          onChange={event => setName(event.target.value)}
          placeholder="Enter name"
          required
        />
      </label>

      <label className="form-label">
        Number
        <input
          type="tel"
          value={number}
          onChange={event => setNumber(event.target.value)}
          placeholder="Enter phone number"
          required
        />
      </label>

      <button type="submit" className="add-button">
        Add contact
      </button>
    </form>
  );
};

export default ContactForm;
