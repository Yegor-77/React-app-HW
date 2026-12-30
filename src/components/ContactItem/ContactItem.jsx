
import PropTypes from 'prop-types';
import './ContactItem.css';

const ContactItem = ({ contact, onDelete }) => {
  return (
    <li className="contact-item">
      <div>
        <span className="contact-name">{contact.name}</span>
        <span className="contact-number">{contact.number}</span>
      </div>

      <button
        type="button"
        className="delete-button"
        onClick={() => onDelete(contact.id)}
      >
        Delete
      </button>
    </li>
  );
};

ContactItem.propTypes = {
  contact: PropTypes.shape({
    id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    number: PropTypes.string.isRequired,
  }).isRequired,
  onDelete: PropTypes.func.isRequired,
};

export default ContactItem;
