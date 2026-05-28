import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addContact } from '../../redux/contactsOps';
import { selectContacts } from '../../redux/contactsSlice';
import css from './ContactForm.module.css';

export default function ContactForm() {
    const [name, setName] = useState('');
    const [number, setNumber] = useState('');
    const dispatch = useDispatch();
    const contacts = useSelector(selectContacts);
    const loading = useSelector(state => state.contacts.loading);

    const handleSubmit = e => {
        e.preventDefault();

        const isDuplicate = contacts.some(
            contact => contact.name.toLowerCase() === name.toLowerCase()
        );

        if (isDuplicate) {
            alert(`${name} is already in contacts!`);
            return;
        }

        dispatch(addContact({ name, number }));
        setName('');
        setNumber('');
    };

    return (
        <form className={css.form} onSubmit={handleSubmit}>
            <label className={css.label}>
                Name
                <input
                    type="text"
                    className={css.input}
                    value={name}
                    onChange={e => setName(e.target.value)}
                    required
                />
            </label>

            <label className={css.label}>
                Phone Number
                <input
                    type="tel"
                    className={css.input}
                    value={number}
                    onChange={e => setNumber(e.target.value)}
                    required
                />
            </label>

            <button
                type="submit"
                className={css.button}
                disabled={loading}
            >
                {loading ? 'Adding...' : 'Add Contact'}
            </button>
        </form>
    );
}