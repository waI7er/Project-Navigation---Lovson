import React, { createContext, useState } from "react";
import { initialContacts } from "../data/contacts";

export const ContactsContext = createContext({
  contacts: [],
  addContact: () => {},
  removeContact: () => {},
});

export const ContactsProvider = ({ children }) => {
  const [contacts, setContacts] = useState(initialContacts);

  const addContact = ({ name, phone }) => {
    const newContact = {
      id: Date.now().toString(),
      name,
      phone,
    };
    setContacts((prev) => [newContact, ...prev]);
  };

  const removeContact = (id) => {
    setContacts((prev) => prev.filter((c) => c.id !== id));
  };

  return (
    <ContactsContext.Provider value={{ contacts, addContact, removeContact }}>
      {children}
    </ContactsContext.Provider>
  );
};
