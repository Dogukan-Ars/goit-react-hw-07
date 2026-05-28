import { createSlice, createSelector } from '@reduxjs/toolkit';
import { selectNameFilter } from './filtersSlice';

const contactsSlice = createSlice({
    name: 'contacts',
    initialState: {
        items: [],
        loading: false,
        error: null,
    },
    reducers: {},
    extraReducers: builder => {
        builder
            // fetchContacts
            .addCase('contacts/fetchAll/pending', state => {
                state.loading = true;
                state.error = null;
            })
            .addCase('contacts/fetchAll/fulfilled', (state, action) => {
                state.loading = false;
                state.items = action.payload;
            })
            .addCase('contacts/fetchAll/rejected', (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            // addContact
            .addCase('contacts/addContact/pending', state => {
                state.loading = true;
                state.error = null;
            })
            .addCase('contacts/addContact/fulfilled', (state, action) => {
                state.loading = false;
                state.items.push(action.payload);
            })
            .addCase('contacts/addContact/rejected', (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            // deleteContact
            .addCase('contacts/deleteContact/pending', state => {
                state.loading = true;
                state.error = null;
            })
            .addCase('contacts/deleteContact/fulfilled', (state, action) => {
                state.loading = false;
                state.items = state.items.filter(item => item.id !== action.payload);
            })
            .addCase('contacts/deleteContact/rejected', (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    },
});

export const contactsReducer = contactsSlice.reducer;

// Memolu Seçici
export const selectContacts = state => state.contacts.items;

export const selectFilteredContacts = createSelector(
    [selectContacts, selectNameFilter],
    (contacts, nameFilter) =>
        contacts.filter(contact =>
            contact.name.toLowerCase().includes(nameFilter.toLowerCase())
        )
);