
import PropTypes from 'prop-types';
import { useDispatch, useSelector } from 'react-redux';
import { changeFilter } from '../../redux/contactsSlice';
import './Filter.css';

const Filter = () => {
  const dispatch = useDispatch();
  const filter = useSelector(state => state.contacts.filter);

  return (
    <div className="filter">
      <label htmlFor="filter-input">Find contacts by name</label>

      <input
        id="filter-input"
        type="text"
        value={filter}
        onChange={event => dispatch(changeFilter(event.target.value))}
        placeholder="Search contacts..."
      />
    </div>
  );
};

Filter.propTypes = {};

export default Filter;
