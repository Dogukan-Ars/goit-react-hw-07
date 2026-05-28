import { useSelector, useDispatch } from 'react-redux';
import { deleteContact } from '../../redux/contactsOps';
import { selectFilteredContacts } from '../../redux/contactsSlice';
import css from './ContactList.module.css';

export default function ContactList() {
    const contacts = useSelector(selectFilteredContacts);
    const loading = useSelector(state => state.contacts.loading);
    const error = useSelector(state => state.contacts.error);
    const dispatch = useDispatch();

    // Loading durumu
    if (loading) {
        return <p className={css.loading}>Loading contacts...</p>;
    }

    // Error durumu
    if (error) {
        return <p className={css.error}>❌ Error: {error}</p>;
    }

    // Liste boş ise
    if (contacts.length === 0) {
        return <p className={css.message}>No contacts found.</p>;
    }

    return (
        <ul className={css.list}>
            {contacts.map(({ id, name, number }) => (
                <li key={id} className={css.item}>
                    <span>
                        {name}: <strong>{number}</strong>
                    </span>
                    <button
                        className={css.button}
                        onClick={() => dispatch(deleteContact(id))}
                    >
                        Delete
                    </button>
                </li>
            ))}
        </ul>
    );
}